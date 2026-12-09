---
title: Run and Monitor Apps
description: Learn how to run, stop, and configure startup applications on your board using App Lab.
overwriteSidebar: Run & Monitor
tags: [UNO Q, App Lab, Startup, Default App, Headless]
---

Run Apps on your board, monitor their logs, and choose which App starts automatically when the board powers on.

## Run an App

When you have finished writing or modifying your code in the App Lab, you can execute it directly on your connected board.

1. [Open an App](../manage-apps/#open-an-app).
2. Click the **Run (▶)** button in the top navigation bar.
3. The **Console** panel opens automatically at the bottom of the editor as Arduino App Lab compiles your project, transfers it to the board's active memory, and launches it. Start-up logs appear in the **App launch** tab.
   ![Screenshot of Arduino App Lab while an App starts: the text "Running..." is displayed next to the Stop button, and the Console shows only the App launch tab.](../../assets/playwright/editor/console/app-launch-starting.png)
   <Alert type="info">

   **Note:** While the App is starting, only the **App launch** tab is available, and the system displays the text _"Running…"_ next to the **Stop** button.

   </Alert>
4. When the App has started, the **Python** and **Serial Monitor** tabs become available, and the **Python** tab is selected automatically.
   ![Screenshot of the Console in Arduino App Lab after the App has started, with the App launch, Python, and Serial Monitor tabs.](../../assets/playwright/editor/console/console-header-hl.png)

## Reload a Running App

When you edit Python code, sketch files, files imported or replaced across the App, or Bricks while an App is running, App Lab records the pending changes, logs them in the **App launch** tab, and displays a **Reload** button next to **Stop** in the top navigation bar.

Select **Reload** to apply your latest changes without manually stopping and starting the App:

- **In-place reload:** For minor changes such as Python edits, App Lab reloads the App inside its running container (**Reloading...** → **Done**).
- **Full restart:** For changes that require a new sketch build or container—such as editing `sketch.ino` or adding a Brick—App Lab stops and starts the App again (**Stopping...** → **Launching...** → **Done**). If a newly added Brick requires configuration, an AI model, or Arduino Cloud provisioning, App Lab prompts you to complete it before reloading.

<Alert type="info">

**Note:** Reloading a running App requires Arduino App CLI 0.15 or later on the board. On an older board stack, App Lab notifies you to [update the board](../../configure/config/#manage-software-updates).

</Alert>

## Run at Startup

If you want your application to launch automatically whenever your board receives power, you must configure it as a **startup app**.

1. [Open an App](../manage-apps/#open-an-app).
1. Select the arrow (**▼**) next to the App name near the top left corner.
1. Enable **Run at startup**.

You can also enable **Run at startup** from the menu of an App in the **Apps** list.

Once configured, your board automatically starts the App every time you plug it into any power source, even without a computer. To set the startup App from the board's terminal, run `arduino-app-cli properties set default <app>`.

<Alert type="note">

**Important:** Only one App can be set to run at startup at any given time. Setting a new App as the startup app will replace the previous configuration.

</Alert>

## Stop an App

You can **stop** a running App in two ways:

- When you run an App, the **Run** button will be replaced by a **Stop** button. Click it to halt the application.
  ![Screenshot of the App Editor in Arduino App Lab, highlighting the Stop button in the top-right corner.](../../assets/playwright/editor/stop-button.png)
- You can always stop a running App by clicking the **Stop** button in the right corner of the **bottom status bar**.
  ![Screenshot of Arduino App Lab, highlighting the Stop button in the right corner of the bottom status bar.](../../assets/playwright/editor/stop-button-bottom.png)

## Monitor an App

When an App is running, you can monitor its execution through the **Console** panel at the bottom of the editor. Select the tabs at the top of the panel to switch between views:

- **App launch:** Displays logs related to code compilation, file transfer, and the deployment process. Check this tab if your App fails to launch.
- **Python:** Displays standard output from your Python script, such as `print()` statements. This is where you monitor the high-level logic and any errors on the Linux side.
- **Serial Monitor:** Displays logs from your microcontroller's sketch. Standard `Serial.print()` commands are automatically routed here.
- **Brick logs:** Each Brick container gets a separate tab, labeled with the Brick ID and the container name, such as `arduino:object_detection [ei-obj-detection-runner]`. A Brick that runs several containers gets one tab for each. Bricks that run inside your Python script, and containers that don't belong to a Brick, log to the **Python** tab instead. Check these tabs to troubleshoot a Brick.

Use the console toolbar to toggle autoscroll (**Enable autoscroll** or **Disable autoscroll**), toggle timestamps (**Show timestamp** or **Hide timestamp**), or select **Clear log**. You can also **Maximize**, **Minimize**, or **Close** the panel at any time (even while the App starts or stops) and select **Open console** to reopen it.

### Send Input to the Sketch

In the **Serial Monitor** tab, type a message in the field at the bottom of the console and press **Enter** to send it to the sketch. Read it in your sketch with `Monitor.read()` or `Serial.read()`. See the [Monitor API](../../bridge/bridge-api/#monitor-api).
