# Docs Automation Screenshots

This directory contains automated visual capture scripts for Arduino documentation. It uses [Playwright](https://playwright.dev/) to interact with local development builds and capture, highlight, and crop screenshots consistently.

## Prerequisites

1. **Physical Board Requirement**: A supported board (e.g. Arduino UNO Q) **must be powered on, running its software stack, and connected via USB or reachable over the local network** before starting.
2. **Environment**: Ensure you have Node.js, Yarn, and Direnv installed as per the repository setup instructions.
3. **Playwright Dependencies**: Run `npm install` inside this `scripts/playwright` directory, and ensure the Chromium binary is installed:
   ```bash
   npx playwright install chromium
   ```

## Setup & Execution

1. **Start the target app:**
   Navigate to the `arduino-app-lab` repository and start the local development server:
   ```bash
   yarn start-app-lab-desktop
   ```
2. **Run the automation script:**
   From the `docs-content/scripts/playwright` directory, execute:
   ```bash
   node runner.js --flow app-lab
   ```
   By default, screenshots are saved directly to `../../content/software/app-lab/assets/playwright`.

### Segmented / Step Execution
You can run specific steps of a flow using the `--step` flag:
- `node runner.js --flow app-lab --step navigation` (Sidebar and Status bar)
- `node runner.js --flow app-lab --step inspirations` (Inspirations card and detail views)
- `node runner.js --flow app-lab --step editor` (App creation and Editor panels)
- `node runner.js --flow app-lab --step run` (App compile, execution, stop, and console)
- `node runner.js --flow app-lab --step terminal` (Board shell button in the status bar)
- `node runner.js --flow app-lab --step manage` (Import, Publish on Project Hub, and App release dialogs)
- `node runner.js --flow app-lab --step agent` (Agent panel in the editor and Agent mode toggle)
- `node runner.js --flow app-lab --step models` (Hugging Face models in the Large Language Model Brick)
- `node runner.js --flow app-lab --step edge-impulse` (Edge Impulse custom models in the Video Object Detection Brick)
- `node runner.js --flow app-lab --step settings` (Board extensions, Flash board button, and the flasher configuration step)

The `manage`, `agent`, and `models` steps reuse the `AwesomeApp` created by the `editor` step, and create it when it is missing. The `models` step adds the Large Language Model Brick to `AwesomeApp`; the next `editor` run deletes and recreates the App. No step uploads, builds, installs, or flashes anything: dialogs are captured and closed.

App Lab reopens the last workspace on launch, so the flow returns to the **Apps** page before each step.

When a step fails, the runner writes a DOM dump, a screenshot, and the error details to the `debug/` directory.

## Modifying Locators and Adding Flows

- `core/capture.js`: Contains reusable visual capture logic, orthogonal connector drawing, label distribution, toast/cursor/animation suppression, configurable DOM normalization (`disk`, `ram`, `cpu`, `wifiSsid`, `ipAddress`, `settingsDiskUsage`, `consoleTimestamp`, `releaseTimestamp`), and updates `capture-ledger.json` with the capture date (`YYYY-MM-DD`) of every screenshot taken.
- `capture-ledger.json`: Records the last capture date (`YYYY-MM-DD`, or `{ "date": "YYYY-MM-DD", "values": { ... } }` when overriding DOM normalization values per image) and optional global `"_defaults"` overrides. Pass `--record-values` (or `--record-values=per-image`) to `runner.js` to record the live values from the current run into `capture-ledger.json`.
- `core/app-lab.js`: Shared App Lab navigation (board selection, Apps page, opening an App, App menu, dialogs, console). Flows and other Playwright scripts use it, so a locator changed for a new App Lab version is fixed in one place.
- `flows/app-lab.js`: Contains the sequence of interactions and locators for App Lab.
- `flows/renders.js`: Generates cropped board hardware callout diagrams (such as the `JCTL` boot pins for UNO Q and VENTUNO Q) directly from the board renders in `content/software/app-lab/assets/renders/` (`node runner.js --flow renders`).
- `flows/arduino-cloud.js`: Template for adding automated visual captures for other Arduino services.
