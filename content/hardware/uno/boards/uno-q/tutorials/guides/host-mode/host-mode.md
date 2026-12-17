---
title: Force USB Host Mode on UNO Q
overwriteSidebar: Force USB Host Mode
description: USB host mode is not automatically enabled when the UNO Q is powered via its 5V / VIN pin. This tutorial explains how to enable it.
author: Karl Söderby
tags: [UNO Q, USB, Host Mode, JCTL, PMIC]
---

When the **Arduino® UNO Q** is powered externally via the 5V/VIN pin rather than the USB-C® port, the **Power Management Integrated Circuit (PMIC)** does not detect a USB connection. As a result, the board does not take on the USB host role, and USB peripherals connected to the USB-C® port are not initialized or detected.

To work around this, you can force USB host mode by bridging two pins on the **JCTL** header. This instructs the USB-C® controller to operate as a host regardless of how the board is powered.

## Host Mode and Power

Host mode only defines the UNO Q's **data role** on the USB bus: the board acts as the host, and the connected devices act as peripherals. It does not change how power is delivered.

The UNO Q does not supply power to USB peripherals through its USB-C® port, and forcing host mode does not change this. Any USB peripheral connected to the board, for example through a USB On-The-Go (OTG) adapter, must be powered separately. You can use a self-powered peripheral or a powered USB hub.

## Requirements

- (x1) [Arduino® UNO Q 2GB](https://store.arduino.cc/products/uno-q) or [UNO Q 4GB](https://store.arduino.cc/products/uno-q-4gb)
- (x1) [USB-C® cable](https://store.arduino.cc/products/usb-cable2in1-type-c)
- Female-to-female jumper cable or jumper cap
- An external power source for your USB peripheral(s), such as a self-powered peripheral or a powered USB hub

## Force Host Mode

With the board **powered off**, short the two designated pins on the **JCTL** header using a jumper cable or cap, as shown in the image below.

![Short the JCTL pins to force host mode](assets/enable-host-mode.png)

Power the board on. The USB-C® controller will now operate in host mode, and connected USB peripherals will be detected as expected, as long as they are powered separately.

<Alert type="info">

The JCTL header operates at **1.8 V** logic. Never attempt applying 3.3 V or 5 V signals to these pins (in this tutorial, we are simply bridging them).

</Alert>

