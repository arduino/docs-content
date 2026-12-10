---
title: 'Downloading and installing the Arduino IDE 2'
difficulty: beginner
description: 'A quick guide on how to install the IDE 2 on your operating system.'
tags:
 - Installation
author: 'Karl Söderby'
---

## Downloading and Installing the Arduino IDE 2

In this tutorial, we will show how to download and install the Arduino IDE 2 on your Windows, Mac, or Linux computer.

You can easily download the editor from the [Arduino Software page](https://www.arduino.cc/en/software). 

### Requirements

- **Windows** - Win 10 and newer, 64 bits
- **Linux** - 64 bits
- **macOS** - Version 10.15: "Catalina" or newer, 64 bits

### The Arduino IDE 2

The Arduino IDE 2 is an open-source project. It is a big step from its sturdy predecessor, Arduino IDE 1.x, and comes with revamped UI, improved board & library manager, debugger, autocomplete feature and much more. 

### Download the Editor

Downloading the Arduino IDE 2 is done through the [Arduino Software page](https://www.arduino.cc/en/software). Here you will also find information on the other editors available to use. 

[![ ](assets/download-ide.png)](https://www.arduino.cc/en/software)

### Installation

#### Windows

To install the Arduino IDE 2 on a Windows computer, simply run the file downloaded from the software page.

![Running the installation file.](assets/downloading-and-installing-img01.png)

Follow the instructions in the installation guide. The installation may take several minutes.

![Instructions for installing the IDE 2](assets/downloading-and-installing-img02.png)

You can now use the Arduino IDE 2 on your Windows computer!

#### macOS

To install the Arduino IDE 2 on a macOS computer, simply copy the downloaded file into your application folder. 

![Installation on macOS.](assets/downloading-and-installing-img03.png)

You can now use the Arduino IDE 2 on your macOS computer!

#### Linux 

To install the Arduino IDE 2 on Linux, first download the **AppImage 64 bits (X86-64)** from the [Arduino Software page](https://www.arduino.cc/en/software). 

Before we can launch the editor, we need to first make it an **executable file**. This is done by:
- right-click the file,
- choose **Properties**,
- select **Permissions** tab, 
- tick the **Allow executing file as program** box.

![Allow execution of file.](assets/linux-installation.gif)

You can now double click the file to launch the Arduino IDE 2 on your Linux machine. In case you cannot run the AppImage file, make sure that FUSE is installed on your system.

In Ubuntu (>= 22.04):
```bash
sudo add-apt-repository universe
sudo apt install libfuse2
```

In Fedora
```bash
dnf install fuse
```

See instructions for installing FUSE on your distribution [here](https://github.com/AppImage/AppImageKit/wiki/FUSE).

If the Arduino IDE 2 closes as soon as you launch it on Ubuntu 24.04 or newer, launch it from a terminal to see the error. The following message means that Ubuntu is blocking the sandbox that the IDE uses:

```text
FATAL:setuid_sandbox_host.cc(158)] The SUID sandbox helper binary was found, but is not configured correctly. Rather than run without sandboxing I'm aborting now.
```

Starting with Ubuntu 24.04, only applications with an AppArmor profile can create the unprivileged user namespaces that the sandbox needs. To create a profile for the Arduino IDE 2:

1. Find the full path of the file that you launch. This is the AppImage file itself, or the `arduino-ide` file inside the folder if you downloaded the ZIP file. The path must point to that file, not to the folder that contains it.
2. Open a new profile file in a text editor:

   ```bash
   sudo nano /etc/apparmor.d/arduino-ide
   ```

3. Paste the following content, replace `/opt/arduino-ide/arduino-ide_2.3.11_Linux_64bit.AppImage` with the path from step 1, and save the file:

   ```text
   abi <abi/4.0>,
   include <tunables/global>

   profile arduino-ide /opt/arduino-ide/arduino-ide_2.3.11_Linux_64bit.AppImage flags=(unconfined) {
     userns,
     include if exists <local/arduino-ide>
   }
   ```

4. Load the profile:

   ```bash
   sudo apparmor_parser -r /etc/apparmor.d/arduino-ide
   ```

5. Launch the Arduino IDE 2 again. The profile loads automatically when the computer restarts.

<Alert type="note">

**Important:** The profile only applies to the exact path in the file. If you move or rename the AppImage file or the IDE folder, for example when you install a new version, update the path in the profile and run the `apparmor_parser` command again.

</Alert>

<Alert type="warning">

**Warning:** Avoid launching the IDE with the `--no-sandbox` option or turning off the restriction for the whole system. Both remove a security protection instead of granting it to the Arduino IDE 2 only.

</Alert>

To enable the Arduino IDE to access the serial port and upload code to your board, the following rules can be added to `/etc/udev/rules.d/99-arduino.rules`.
```
SUBSYSTEMS=="usb", ATTRS{idVendor}=="2341", GROUP="plugdev", MODE="0666"
SUBSYSTEMS=="usb", ATTRS{idVendor}=="2a03", GROUP="plugdev", MODE="0666"
```

Most Arduino boards use the USB vendor ID `2341`. Some older boards, such as UNO Rev3 units made by arduino.org, use `2a03`. If your board still can't be accessed, run `lsusb` with the board connected: the first part of its ID (for example `2a03` in `ID 2a03:0043`) is the vendor ID to use in the rule.

***Make sure you've run the `post_install.sh` script to set the correct udev rules. You can find full instructions and download links in our [Help Center article](https://support.arduino.cc/hc/en-us/articles/9005041052444-Fix-udev-rules-on-Linux) on fixing udev rules.***
