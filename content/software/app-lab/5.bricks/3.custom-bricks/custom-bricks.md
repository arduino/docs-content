---
title: Create Custom Bricks in Arduino App Lab
description: Learn how to create and manage Custom Bricks to expand your Apps with custom Python libraries and Docker containers.
overwriteSidebar: Custom Bricks
tags:
  - Bricks
  - Python
  - Docker
  - Custom
  - Arduino App Lab
---

**Custom Bricks** allow you to create additional Docker services and companion Python packages for use by an App.

While Arduino Bricks provide ready-to-use features, Custom Bricks let you integrate any tool or service your application needs.

## Anatomy of a Custom Brick

A Custom Brick is a self-contained package stored locally within your App. Each Custom Brick is located inside the `bricks/` folder within your App's root directory, and the Brick's ID corresponds to the name of its folder. Custom Bricks don't use a namespace prefix (like `arduino:`). Use lowercase letters, digits, and underscores starting with a letter (such as `soil_sensor`), and avoid Python keywords, Python standard library module names (such as `json` or `time`), and `arduino`.

A typical Custom Brick structure looks like this:

```text
my-app/
├── app.yaml
├── python/main.py
└── bricks/
    └── my_custom_brick/            # The Brick ID and folder name
        ├── brick_config.yaml       # Brick metadata and variables (required)
        ├── __init__.py             # Python logic (optional)
        ├── brick_compose.yaml      # Docker Compose configuration (optional)
        ├── requirements.txt        # Python dependencies (optional)
        ├── README.md               # Documentation shown in App Lab (optional)
        ├── docs/API.md             # API documentation shown in App Lab (optional)
        └── examples/               # Usage examples shown in App Lab (optional)
```

Only `brick_config.yaml` is required, and it must contain an `id`. App Lab shows the `README.md`, `docs/API.md`, and `examples/` content in the Brick's **Overview**, **API documentation**, and **Usage examples** tabs, just like for Arduino Bricks.

<Alert type="info">

**Note:** Custom Bricks are local to the App they are created in. They are not shared across different Apps or listed in the **Arduino Brick Registry** until you publish them. See [Share a Custom Brick](#share-a-custom-brick).

</Alert>

## Create a Custom Brick

You can generate the foundational structure for a Custom Brick directly from the App Lab interface.

1. [Open an App](../../apps/manage-apps/#open-an-app).
2. Select **Add Brick** in the **Bricks** section (or open the **Bricks** panel in the **Editor sidebar**).
   ![Screenshot of the App Editor in Arduino App Lab, highlighting the Add Brick button at the top of the Editor sidebar.](../../assets/playwright/editor/add-brick-button.png)
3. At the bottom of the **Bricks** panel (**Build a custom Brick**), select **Create** to open the **Create a custom Brick** dialog.
4. Enter a name for your Brick and select **Create**.
5. App Lab generates a folder for your Custom Brick inside the `bricks/` directory, with a `brick_config.yaml`, a `README.md`, an empty `brick_compose.yaml`, and an `__init__.py` file containing a sample managed Brick class (`Greeter`) that you can replace with your own code.

To rename a Custom Brick later, open its menu in the **Bricks** section to open **Rename custom Brick** (update your `main.py` imports to match the new ID). Selecting **Delete** opens **Delete custom Brick**: the folder stays inside `bricks/`, while the Brick is removed from the App.

### Configuration (`brick_config.yaml`)

The `brick_config.yaml` file defines the identity of your Brick and the environment variables it accepts from the App Lab UI.

```yaml
id: my_custom_brick
name: My Custom Brick
variables:
  - name: "MY_SETTING"
    description: "A custom setting for this brick"
    default_value: "123"
```

### Python Logic (`__init__.py`)

Custom Bricks can be implemented in two ways depending on your needs:

#### Simple Function-based Bricks

For utility functions or simple logic, you define plain Python functions. You don't need to use any special decorators.

```python
# bricks/my_custom_brick/__init__.py
def say_hello():
    print("Hello from the custom brick!")
```

#### Managed Class-based Bricks

If you want your Custom Brick to behave exactly like an official Brick with automatic lifecycle management (background threads, startup/shutdown hooks), use the `@brick` decorator on the class. The App lifecycle management system will automatically call certain methods of the decorated class:

```python
# bricks/my_custom_brick/__init__.py
from arduino.app_utils import brick
import time

@brick
class MyManagedBrick:
    def start(self):
        print("[Brick] Started")

    @brick.loop
    def my_background_task(self):
        print("[Brick] Running in background...")
        time.sleep(1)
```

For details on how to utilize the lifecycle management features of the App framework in the Python package of your custom App, see [Bricks Architecture and Configuration Reference](../bricks-reference/).

### Docker Containers (`brick_compose.yaml`)

If your Custom Brick requires external services (such as databases or companion APIs), you can define them in this file. The `brick_compose.yaml` file is a standard [Docker Compose file](https://docs.docker.com/reference/compose-file/). The orchestrator will automatically pull and run these containers alongside your App. For full details on Docker capabilities and networking, see [Bricks Architecture and Configuration Reference](../bricks-reference/).

```yaml
# bricks/my_custom_brick/brick_compose.yaml
services:
  my_service:
    image: some_registry/some_image:latest
    ports:
      - 8080
```

<Alert type="warning">

**Important:** The orchestrator executes the custom brick's Python code (in `__init__.py`) within the main application's container, **not** inside the custom Docker containers you define here. This means your Python code can't directly access system libraries or files inside the container. Instead, your Python code must communicate with the containerized service over the virtual Docker Compose network using a network API (such as HTTP, WebSockets, or TCP/IP). You can reach the service using the service name defined in your `brick_compose.yaml` (e.g., `my_service`) as the hostname.

</Alert>

<Alert type="info">

**Note:** Docker images specified in `brick_compose.yaml` must be publicly accessible, as App Lab doesn't currently support private registries for Custom Bricks.

</Alert>

## Using Your Custom Brick

Once you create a Custom Brick, using it is identical to using a built-in Brick. You import its Python package into your App's `main.py` to instantiate its classes or call its functions.

### Registration (`app.yaml`)

The App Lab UI adds the Custom Brick to `app.yaml` when you add it to your App, and stores the variable values you set in the Brick configuration.

```yaml
# app.yaml
bricks:
  - my_custom_brick:
      variables:
        MY_SETTING: "123"
```

### Implementation (`python/main.py`)

The orchestrator automatically adds the `bricks/` directory to your Python `sys.path`. You can import the Brick's Python package (its folder name) directly inside `main.py`:

```python
# python/main.py
import os
from arduino.app_utils import App
from my_custom_brick import say_hello, MyManagedBrick

# Call a simple function
say_hello()

# Read the variable passed from the UI
print("Setting:", os.getenv("MY_SETTING"))

# Instantiate a managed brick so App.run() handles it
managed_brick = MyManagedBrick()

# Start the App
App.run()
```

For more details on how to import and initialize Bricks, see [Use Bricks in Your App](../use-bricks/).

## Custom Brick Examples

These examples illustrate key custom container concepts. Each example includes a complete, downloadable App archive that you can [import into Arduino App Lab](../../apps/manage-apps/#import-an-app).

### Use of a container

This example illustrates how to deploy a standard background container and connect to its services over the virtual network.

```yaml
services:
  hello_server:
    # Create a container from a Docker image that provides the BSD Netcat networking utility.
    image: toolbelt/netcat
    # Use Netcat to create a web server that responds with a simple message.
    # See: https://manpages.debian.org/unstable/netcat-openbsd/nc.1.en.html
    entrypoint: |
      sh -c ' \
        while true; do
          echo -e "HTTP/1.1 200 OK\r\n\r\nHello, world!" \
          | \
            nc -l -p 5000 -q 0 -v
        done \
      '
    ports:
      # Expose the port for communication with the container's web server.
      # See: https://docs.docker.com/reference/compose-file/services/#ports
      - 5000
```

This Brick provides an interface that can be used from the Python code running on the App's main container:

```py
import requests

from arduino.app_utils import App

response = requests.get("http://hello_server:5000")
print("Web server response:", response.text)

App.run()
```

**Download Example:** [simple-web-server-brick.zip](https://content.arduino.cc/assets/simple-web-server-brick.zip)

### Giving the container access to system resources

This example shows how to configure your Docker service to access physical devices exposed to the container.

```yaml
# See: https://docs.docker.com/reference/compose-file/services/
services:
  sound_devices:
    # Create a container from a Docker image that provides the BSD Netcat networking utility.
    image: toolbelt/netcat
    # Make the host system's sound devices available for use inside the container.
    devices:
      - /dev/snd
    # Use Netcat to create a web server that responds with a list of the sound devices present in the container.
    # See: https://manpages.debian.org/unstable/netcat-openbsd/nc.1.en.html
    entrypoint: |
      sh -c ' \
        while true; do
          sound_devices="$$(ls -1 /dev/snd)"

          echo -e "HTTP/1.1 200 OK\r\n\r\n$$sound_devices" \
          | \
            nc -l -p 5000 -q 0 -v
        done \
      '
    ports:
      # Expose the port for communication with the container's web server.
      # See: https://docs.docker.com/reference/compose-file/services/#ports
      - 5000
```

Minimal Python code to interact with the Brick from the App's main container:

```py
import requests

from arduino.app_utils import App

# Make an HTTP request to the custom Brick's web server.
# See: https://requests.readthedocs.io/en/latest/user/quickstart/#make-a-request
response = requests.get("http://sound_devices:5000")
print("Sound devices:")
print(response.text)

App.run()
```

**Download Example:** [simple-device-access-brick.zip](https://content.arduino.cc/assets/simple-device-access-brick.zip)

## AI Models in Custom Bricks

In the App Lab ecosystem, there is a strict separation between **AI Bricks** (the Python interface and the container that runs inference) and AI models (the model files and weights). Models are stored on the board and managed by the system, not by the Brick: they come from the board's model catalog, or from custom models you train on Edge Impulse through App Lab. See [AI Models](../../integrations/models/).

A Custom Brick can use a model from the board by referring to its model ID:

- **Model per App**: Set `model` on the Brick entry in `app.yaml`. This is the model the App's containers receive when the App starts. App Lab doesn't show an **AI models** tab for Custom Bricks, so edit `app.yaml` directly.
- **Default model**: Set `model_name` in `brick_config.yaml` to the ID of the model the Brick is designed for. In Custom Bricks, this default isn't passed to the containers, so also set `model` in `app.yaml`.

```yaml
# bricks/my_custom_brick/brick_config.yaml
id: my_custom_brick
name: My Custom Brick
model_name: yolox-object-detection
```

```yaml
# app.yaml
bricks:
  - my_custom_brick:
      model: yolox-object-detection
```

When the App starts, the App's containers, including the Brick's, receive the configuration variables that the board's model catalog defines for the selected model, such as `EI_OBJ_DETECTION_MODEL=/models/ootb/ei/yolo-x-nano.eim`. They don't receive the model ID itself.

The model of a Custom Brick isn't downloaded automatically, neither when the App starts nor when you install an [App release](../../apps/manage-apps/#create-an-app-release) of the App. Install it on each board first with `arduino-app-cli model install <model_id>`. If the model isn't installed, the App still starts, but the files the variables point to don't exist. Use `arduino-app-cli model list` to see the IDs of the models for your board, including models that aren't installed yet.

<Alert type="info">

**Note:** When you export an App that contains a Custom Brick, the Brick's source code is included in the export. However, external dependencies like AI models or Docker images are not exported and must be re-downloaded when the App is imported elsewhere.

</Alert>

## Share a Custom Brick

To share a Custom Brick so anyone can discover and install it as a **Community** Brick in Arduino App Lab, publish it in a public GitHub repository and submit it to the [Arduino Brick Registry](https://github.com/arduino/arduino-brick-registry).

Follow the repository layout, metadata, release workflow, and submission instructions in the [Arduino Brick Registry repository](https://github.com/arduino/arduino-brick-registry). Compared to a local Custom Brick inside an App, a published Brick requires:

- **Repository layout:** Place the Brick module in `src/<namespace>/<brick_name>/` (with `__init__.py`, `brick_config.yaml`, and `README.md`), where the two folders match the two parts of the Brick `id`. `src/<namespace>/` contains only the Brick folder. Place optional `docs/API.md`, `examples/` at the repository root next to `src/`.
- **Registry metadata in `brick_config.yaml`:** Use a namespaced `id` (`<namespace>:<brick_name>`) and declare `version`, `description`, `author`, `author_handle`, `brick_repo`, and an OSI-approved SPDX `license`.
- **Digest-pinned container images:** If your Brick defines services in `brick_compose.yaml` (or a board-specific `brick_compose.<board>.yaml`), pin every `image` by SHA-256 digest (`<image>:<tag>@sha256:<digest>`). Registry submissions don't allow `build:` or variable interpolation in `image`.
- **Imports:** Apps import a published Brick as `<namespace>.<brick_name>` (for example, `from acme.soil_sensor import SoilSensor`), not by its folder name. Inside the Brick, import your own modules with relative imports (`from .driver import Driver`).
