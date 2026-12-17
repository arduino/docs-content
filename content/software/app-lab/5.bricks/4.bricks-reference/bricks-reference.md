---
title: Bricks Architecture and Configuration Reference
description: A technical reference for Bricks inside Arduino App Lab, detailing thread lifecycle, YAML schemas, and configuration specifications.
overwriteSidebar: Reference
tags:
  - Bricks
  - Architecture
  - Python
  - Docker
  - Configuration
---

This document details the underlying execution model, thread lifecycle management, file directory structures, and configuration specifications for both preinstalled official bricks and custom bricks in the Arduino App Lab ecosystem.

## Core Concepts & Lifecycle Management

Bricks follow one of two execution patterns inside the `arduino.app_utils` framework, depending on whether you implement them as plain functions or managed classes.

<Alert type="warning">

**Warning:** Because `App.run()` blocks the main thread, you must perform all your brick initialization, variable reading, and setup logic *before* calling `App.run()`.

</Alert>

### Managed Bricks (Class-based)

The vast majority of preinstalled Arduino Bricks, and advanced custom bricks, use a managed lifecycle. By decorating a class with `@brick`, the `arduino.app_utils.App` framework automatically handles its execution in the background.

- **Auto-Registration:** The `@brick` decorator acts as a class patcher. It modifies the `__init__` method of the class so that every time the class is instantiated, it automatically registers itself with the central `AppController` via `App.register(self)`.
- **Method Discovery:** When `App.run()` executes, the orchestrator automatically searches for and spawns background threads to run specific methods defined in your class:
  - `start(self)`: Called exactly once when the application starts. Use this for setup operations.
  - `stop(self)`: Called exactly once when the application is shutting down. Use this for cleanup and releasing resources.
  - `loop(self)`: Executed repeatedly in an infinite loop inside a dedicated background thread.
  - `execute(self)`: Executed exactly once inside its own background thread.
- **Method Decorators:** Instead of using the exact naming conventions above, you can explicitly tag class methods using:
  - `@brick.loop`: Spawns a dedicated background thread to run the decorated method in an infinite loop.
  - `@brick.execute`: Spawns a dedicated background thread to run the decorated method exactly once.

### Unmanaged Bricks (Module or Function-based)

Bricks don't require a managed class structure to execute. They can also be implemented as plain Python modules or functions without lifecycle hooks.

- **Custom Functions:** A custom brick can define plain functions in its `__init__.py` file. The main application script imports these functions and calls them manually.
- **Module Wrappers:** The `arduino:streamlit_ui` brick is an example of an unmanaged brick; it exposes the third-party `streamlit` module directly, bypassing the `App.run()` lifecycle entirely.

## Custom Bricks Directory Structure

Custom bricks are stored locally in your application's `bricks/` folder. The folder name must match the custom brick's configuration ID.

```text
my-app/
├── app.yaml
├── python/main.py
└── bricks/
    └── my_custom_brick/            # The Brick ID (must match id key in manifest)
        ├── brick_config.yaml       # Metadata (required)
        ├── __init__.py             # Python logic (optional)
        ├── brick_compose.yaml      # Docker services (optional)
        ├── requirements.txt        # Python dependencies (optional)
        ├── README.md               # Overview tab in App Lab (optional)
        ├── docs/API.md             # API documentation tab in App Lab (optional)
        └── examples/               # Usage examples tab in App Lab (optional)
```

A folder inside `bricks/` is loaded as a Brick only if it contains a `brick_config.yaml` file with a non-empty `id`. Python packages listed in a Custom Brick's `requirements.txt` are installed into the App's virtual environment when the App starts.

## Brick Manifest Specification (`brick_config.yaml`)

Every brick requires a `brick_config.yaml` file, which acts as a manifest for the App Lab UI and the orchestrator.

### File Schema

```yaml
id: "arduino:object_detection"  # Unique identifier
name: "Object Detection"        # Display name in UI
description: "Detects objects using AI"
category: "video"               # UI category (see the list below)
requires_display: webview       # Signal UI to automatically launch a webview window
required_devices:               # Required device classes (validated at startup)
  - camera
ports:                          # Network ports to expose
  - 7000
model_name: "yolox-object-detection"  # Default AI model ID
model_by_boards:                # Default AI model per board (overrides model_name)
  - platform: ventunoq
    model: "yolox-qnn-object-detection"
ai_frameworks_compatibility:    # AI frameworks the Brick can run
  - qnn
variables:                      # Configurable parameters (Environment Variables)
  - name: "THRESHOLD"
    description: "Detection sensitivity threshold (0.0 to 1.0)"
    default_value: "0.5"
    hidden: false               # If true, hidden from the UI
    secret: false               # If true, value is masked in the UI
  - name: "API_KEY"
    description: "Optional cloud service token"
    # No default_value means this is a required field in the UI
    secret: true                # Masks the input field

supported_boards:               # Limit brick to specific hardware
  - unoq
  - ventunoq
requires_services:              # Depend on core system containers
  - "arduino:genie_audio"       # Always required
  - id: "arduino:genie"         # Only required when the selected model matches
    when:
      model: "genie:*"
mount_devices_into_container: true # Allow Docker containers to access hardware
```

### Key Fields Detail

- **`id`**: The unique identifier used by the system.
  - **Official Bricks:** Use the `arduino:` prefix (for example, `arduino:web_ui`).
  - **Community Bricks ([Arduino Brick Registry](https://github.com/arduino/arduino-brick-registry)):** Use a `<namespace>:<name>` identifier (for example, `acme:camera`, optionally pinned to `@<version>` in CLI commands). The registry accepts an `id` only if:
    - `<namespace>` and `<name>` use lowercase letters, digits, and underscores, and start with a letter (`acme_labs`, not `acme-labs`);
    - neither `<namespace>` nor `<name>` is a Python keyword (such as `class` or `import`);
    - `<namespace>` is not the name of a Python standard library module (such as `json` or `time`) and is not `arduino`.
Install them from [Arduino App Lab](../use-bricks/#add-a-brick-from-the-catalog) or from the board's terminal with [`arduino-app-cli brick install`](../../cli/commands/#brick-install).
  - **Custom Bricks:** Match the folder name in `bricks/` and do **not** use a namespace prefix.
- **Arduino Brick Registry metadata fields:** Bricks published to the Arduino Brick Registry also declare `version` (semantic version matching the release tag), `description`, `author`, `author_handle` (GitHub username), `brick_repo` (public GitHub repository URL), and `license` (a single OSI-approved SPDX identifier such as `MIT` or `MPL-2.0`), plus optional `min_app_cli`. See the [Arduino Brick Registry repository](https://github.com/arduino/arduino-brick-registry) for the complete submission specification.
- **`variables`**: Parameters injected as **Environment Variables** into the app's environment.
  - Accessed in Python via `os.getenv("VARIABLE_NAME")`.
  - **Required Variables:** If `default_value` is missing, the user must provide a value in the UI before running the app.
  - **Secrets:** Setting `secret: true` will mask the input field in the App Lab UI.
- **`category`**: Groups the Brick in the App Lab Bricks catalog. Arduino Bricks use `ai`, `audio`, `image`, `location`, `miscellaneous`, `storage`, `text`, `ui`, and `video`.
- **`supported_boards`**: Limits the Brick to specific boards (`unoq`, `ventunoq`). If omitted, the Brick is available on every board.
- **`model_name`**: The ID of the AI model the Brick uses by default. An App can select a different model with the `model` key of the Brick's entry in `app.yaml` (see [Application Configuration](#application-configuration-appyaml)).
  - In Custom Bricks, `model_name` isn't passed to the Brick's containers. Select the model with `model` in `app.yaml` instead. See [AI Models in Custom Bricks](../custom-bricks/#ai-models-in-custom-bricks).
  - If you copy a `brick_config.yaml` from the [Arduino Bricks source](https://github.com/arduino/app-bricks-py), rename its `model` key to `model_name`. Custom Bricks ignore a top-level `model` key.
- **`model_by_boards`**: A different default model for specific boards. Each entry sets a `platform` (`unoq` or `ventunoq`) and the `model` to use on that board instead of `model_name`. Only Arduino Bricks support this key. In Custom Bricks, use `model_name`.
- **`requires_display`**: When set to `webview`, this indicates that the brick exposes a graphical interface. This signals the App Lab desktop application to automatically open a new window or browser tab directed to the brick's web interface as soon as the app finishes starting.
- **`requires_services`**: List of core system services (IDs) that must be running for this brick to function (e.g., `arduino:genie` for LLM bricks). An entry can be a plain ID, or an object with an `id` and a `when.model` condition: the service is then only started when the model selected for the Brick matches the pattern, where `*` is the only wildcard.
- **`required_devices`**: Defines the *classes* of hardware devices the brick requires (e.g., `camera`, `microphone`, `speaker`). When the app is started, the `arduino-app-cli` performs startup validation to ensure at least one physical device of that class is currently connected to the board. If not, an error is raised.
- **`mount_devices_into_container`**: When `true`, hardware devices (like `/dev/video0`) requested in `required_devices` are automatically mounted into the brick's Docker container.

## Application Configuration (`app.yaml`)

Bricks must be declared in the `bricks` list within the application's `app.yaml` descriptor file.

Arduino App Lab automatically manages this section when using the visual interface.

```yaml
name: "My App Name"
description: "A description of the app"
icon: "😀"                 # Must be a single emoji
ports: []                 # Array of exposed ports for the app
bricks:
  # Official brick (simple declaration)
  - arduino:web_ui: {}

  # Third-party brick pinned to a specific version
  - acme:weather:
      version: "1.2.0"
      variables:
        CITY: "Turin"

  # Custom brick with configuration variables
  - my_custom_brick:
      variables:
        NAME: "Arduino"
      model: "my_custom_model_id"  # Optional: Bind a specific AI model
```

<Alert type="info">

**Note:** The App-level `required_devices` key is deprecated. Declare the devices a Brick needs with `required_devices` in its `brick_config.yaml` instead.

</Alert>

## Containerization and Networking Constraints

Bricks can execute within an isolated background Docker container. You can configure and manage this behavior:

- **Service Dependencies:** If your brick relies on core containerized system services (such as local AI inference engines), list their system IDs (e.g., `arduino:genie`) in the `requires_services` key of `brick_config.yaml`. The orchestrator ensures these system services are active before launching your brick.
- **Hardware Access:** Setting the `mount_devices_into_container` key of `brick_config.yaml` to `true` instructs the orchestrator to automatically mount any physical hardware devices matching the classes in `required_devices` (e.g., `/dev/video0`) into the brick's Docker container.
- **Virtual Compose Network:** When defining custom services inside a standard [Docker Compose file](https://docs.docker.com/reference/compose-file/) named `brick_compose.yaml`, the orchestrator runs those containers inside an isolated virtual network. The custom brick's Python code running inside the main application container communicates with these services via network APIs (HTTP, WebSockets, or TCP/IP) using the compose service name as the hostname. Built-in and Arduino Brick Registry Bricks can also provide board-specific variants named `brick_compose.<board>.yaml` (for example, `brick_compose.unoq.yaml`).
- **Custom Images (`build`) vs. Registry Images:** A service in a local Custom Brick's `brick_compose.yaml` can either reference a pre-built `image` or build its container from a `Dockerfile` using `build:` (with paths resolved relative to the Brick folder). Built images are compiled on the board at every App start using Docker's classic builder, so BuildKit-only `Dockerfile` syntax (such as `RUN --mount` or heredocs) is not supported. Apps with a Brick that builds its own container cannot be packaged as an [App release](../../apps/manage-apps/#create-an-app-release), and `app start --no-prepare` requires the image to have been built at least once before. Bricks published to the Arduino Brick Registry cannot use `build:` and must pin every `image` by SHA-256 digest (`@sha256:...`).

## Official Repositories

| Repository | Purpose |
| :---- | :---- |
| [`arduino/app-bricks-py`](https://github.com/arduino/app-bricks-py) | Source code for preinstalled official bricks. |
| [`arduino/app-bricks-examples`](https://github.com/arduino/app-bricks-examples) | Reference applications demonstrating brick integration. These are accessible in Arduino App Lab. |
| [`arduino/arduino-app-lab`](https://github.com/arduino/arduino-app-lab) | The Arduino App Lab application. |
| [`arduino/arduino-app-cli`](https://github.com/arduino/arduino-app-cli) | Command-line tool for managing and validating apps. |
| [`arduino/arduino-brick-registry`](https://github.com/arduino/arduino-brick-registry) | The Arduino Brick Registry for community-contributed Bricks and submission instructions. |
