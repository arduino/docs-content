---
title: Connect, Configure, and Update boards in Arduino App Lab
overwriteSidebar: Connect, Configure & Update
description: "Learn how to perform the initial configuration of your board and manage system updates using Arduino App Lab."
---

Once Arduino App Lab is running, it will automatically detect and prepare your board for development. If you are using App Lab in [Single Board Computer (SBC) mode](../../setup/standalone/), the software is already running on the board and no manual connection step is required. If you are working from a separate computer, you will first need to select and connect to your board over USB or your local network.

After connecting, App Lab performs an automated check to ensure your board is correctly configured. While you will typically walk through these steps during your first session, App Lab may prompt you again if certain requirements are missing—for example, if a network connection is unavailable or if a Linux password needs to be set for Network Mode deployment and remote access via SSH.

## Prerequisites

- [Setup Arduino App Lab](../../setup/overview/)

## Board Selection (Connected Mode)

<Alert type="info">

**Note:** Skip this step if you are running Arduino App Lab in [Single Board Computer mode](../../setup/standalone/).

</Alert>

1. Connect your board to your computer using a USB-C cable.
1. Wait for the board to boot (this may take up to 60 seconds).
1. If prompted by your system, allow the board to connect to your computer.
1. Detected boards will appear in Arduino App Lab. Depending on the board configuration, they may have one or more connection options:
   - **USB:** Indicated by a USB icon next to the board model.
   - **Network:** Indicated by a Wi-Fi icon next to the board model.
   ![Screenshot of the board selection screen in Arduino App Lab.](../../assets/board-selection.png)
1. Select a board to connect to it.

<Alert type="info">

**Note:** Network Mode will only be available once the board has been configured with a Wi-Fi network. Please connect via USB for the initial setup to configure these settings.

</Alert>

On subsequent connections, Arduino App Lab automatically selects the last used board and app if detected at startup. If you unplug the connected board or it loses its network connection, App Lab returns to the board selection screen automatically. To manually switch between detected boards, use the board selection control located in the bottom-left corner.

![Screenshot of the status bar in Arduino App Lab, highlighting the board selection control.](../../assets/playwright/statusbar-board-hl.png)

## Board Configuration

A setup wizard will automatically launch if the board has not been configured, is missing working network credentials, or requires a Linux password.

Follow these steps to complete the setup:

1. **Board configuration:**
   - _Keyboard layout._ Choose your preferred keyboard layout. This is essential if you plan to use the board in Standalone (SBC) mode with a physical keyboard.
   - _Board name._ Assign a unique name to your board. This name will identify your board in the App Lab interface and on your local network (e.g., `my-board.local`).
   ![Selecting a board in Arduino App Lab.](../../assets/configuration/initial/board-configuration.png)
1. **Network setup:** Select your local Wi-Fi network and enter the password. An internet connection is required for downloading "Bricks" and system updates. When your board connects to the Internet, it will automatically check for software updates.
1. **Set Linux Password:** Create a custom password for the default `arduino` user account.
   <Alert type="warning">

   **Important:** The Linux password is required for Network Mode, SSH access, and logging into the Debian desktop in SBC mode. Ensure you save it securely.

   </Alert>
1. **Arduino account:** Sign in with your Arduino account to enable additional features. If Arduino App Lab does not prompt you to sign in, you can do this later from the **Account** tab in the sidebar.

## Manage Software Updates

Arduino App Lab automatically manages the software ecosystem on your board to ensure you have the latest features, security patches, and performance improvements.

If updates are available, Arduino App Lab shows the **Updates available** dialog:

- Select **Install updates** to download and install the updates, or **Skip** if you don't want to update the board now.
- Select **Show update details** to see the packages and versions that will be updated.

When the update completes, App Lab may ask you to select **Restart App Lab** to load the new version. You can check for updates at any time from **System version** in [Settings](../settings/#system-info).

![Reviewing software updates in Arduino App Lab](../../assets/configuration/updates/standard/ORIGINAL.png)

If the connection is interrupted, the download will continue once reconnected. If an update keeps failing, [flash the latest Linux image](../flash/) or [contact Arduino Support](https://www.arduino.cc/en/contact-us/).

<Alert type="info">

**Note:** An active internet connection is required for the board to download update packages.

</Alert>

## Next Steps

- [Get Started with Arduino App Lab](../../getting-started/quickstart/)
