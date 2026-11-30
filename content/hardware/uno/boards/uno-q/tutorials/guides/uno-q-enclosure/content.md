---
title: 'Assembling the Arduino® UNO™ Q Enclosure'
overwriteSidebar: UNO Q Enclosure
description: 'Learn how to install the Arduino® UNO™ Q inside the UNO Q Enclosure and use shields, carriers, USB-C®, and Qwiic connectors.'
difficulty: beginner
tags:
  - UNO Q
  - Enclosure
  - Assembly
  - Accessories
author: 'Ernesto Voltaggio'
hardware:
  - hardware/uno/boards/uno-q
---

## Overview

The **Arduino® UNO™ Q Enclosure** is a protective three-piece case designed specifically for the UNO Q. It combines a two-piece snap-fit transparent acrylic shell with a removable silicone side bumper that improves grip and protects the board during everyday desktop use, classroom sessions, and portable testing.

![Top view of the UNO Q installed inside the UNO Q Enclosure](assets/uno-q-enclosure-top-view.jpg)

The transparent shell keeps the onboard status LEDs and the 8 × 13 LED matrix visible while leaving every expansion interface accessible, including the top headers, bottom high-speed carrier connectors, USB-C® port, and Qwiic connector.

## Goals

The goals of this tutorial are the following:

- Identify the components and connector cutouts of the UNO Q Enclosure.
- Install the UNO Q inside the acrylic shell and fit the silicone bumper.
- Connect USB-C, Qwiic, UNO shields, and UNO Q carriers with the enclosure installed.

## Hardware Requirements

- [UNO Q (SKU: ABX00162 or ABX00173)](https://store.arduino.cc/pages/uno-q) (x1)
- [UNO Q Enclosure (SKU: TPX00247)](https://store.arduino.cc/products/uno-q-enclosure) (x1)

## Enclosure Overview

The enclosure consists of three snap-fit parts that require no screws or tools to assemble:

- **Bottom acrylic base:** Supports the underside of the UNO Q and provides dual cutouts for the `JMEDIA` and `JMISC` high-speed connectors.
- **Top acrylic cover:** Snaps onto the bottom base, features an integrated actuator over the onboard user button, and exposes the top pin headers.
- **Silicone bumper:** Wraps around the outer perimeter of the assembled acrylic shell for grip and impact protection, with side openings for the USB-C and Qwiic ports.

![Components of the UNO Q Enclosure alongside the UNO Q board](assets/uno-q-enclosure-components.jpg)

The table below summarizes the openings provided on each side of the enclosure.

| **Location** | **Exposed Interface** | **Purpose** |
|---|---|---|
| Top | `JANALOG` and `JDIGITAL` headers | Stacking compatible UNO shields and jumper wires |
| Top | `JCTL` and `JSPI` headers | Debugging, host-mode control, and SPI access |
| Top-left | User push button | Actuating the onboard button without removing the cover |
| Left side | USB-C port | Power input, programming, data, and USB-C hub connection |
| Right side | Qwiic connector | Connecting Modulino™ nodes and 3.3 V I2C peripherals |
| Bottom | `JMEDIA` and `JMISC` connectors | Docking directly onto compatible UNO Q carriers |

### Mechanical Dimensions

With the silicone bumper installed, the assembled enclosure measures **75.00 × 61.00 × 18.50 mm** (or **73.00 × 59.00 × 14.50 mm** for the acrylic shell alone).

![Mechanical dimensions of the UNO Q Enclosure](assets/uno-q-enclosure-dimensions.png)

For detailed multi-view measurements and part materials, download the [UNO Q Enclosure Mechanical Drawing (PDF)](/resources/datasheets/TPX00247-mechanical-drawing.pdf).

### Package Contents

The UNO Q Enclosure ships pre-assembled in the box with the top cover, bottom base, and silicone bumper fitted together. The UNO Q board is sold separately.

![UNO Q Enclosure retail package with the pre-assembled enclosure](assets/uno-q-enclosure-unboxing.jpg)

## Assembling the Enclosure

Watch the assembly video below for a quick walkthrough, or follow the step-by-step instructions underneath:

<iframe width="100%" height="480" src="https://www.youtube.com/embed/lUyuBhdgm-M" title="Assembling the UNO Q Enclosure" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

Disconnect all cables, shields, and carriers from the UNO Q before installing it in the enclosure, then follow these steps:

1. Slide the silicone bumper off the enclosure and gently unclip the top acrylic cover from the bottom base.
2. Align the UNO Q over the bottom acrylic base so that the `JMEDIA` and `JMISC` connectors on the underside match the two bottom rectangular cutouts, then seat the board flat onto the internal standoffs.
3. Align the top acrylic cover over the board—matching the top-left button actuator with the onboard push button and the header slots with `JANALOG`, `JDIGITAL`, `JCTL`, and `JSPI`—and press down evenly until the side clips snap into place.
4. Stretch the silicone bumper around the perimeter of the acrylic shell, aligning the larger side opening with the USB-C port on the left and the smaller side opening with the Qwiic connector on the right.

**Note:** Make sure the silicone bumper sits flush around the edges of the acrylic shell so that USB-C and Qwiic plugs can be inserted fully without obstruction.

## Using Ports, Shields, and Carriers

Once assembled, you can connect peripherals and expansion hardware directly without removing the UNO Q from the enclosure:

- **USB-C and Qwiic:** Plug a USB-C cable or hub into the left-side cutout and a Qwiic cable into the right-side cutout to connect [Modulino](/hardware/#modulino-family) nodes.
- **UNO Shields:** Align your shield's pins with the exposed `JANALOG` and `JDIGITAL` female headers through the top slots and press down gently until seated.
- **UNO Q Carriers:** Align the exposed `JMEDIA` and `JMISC` connectors on the underside of the enclosure with the mating high-speed headers on compatible carriers such as the [UNO Media Carrier](/hardware/uno-media-carrier/) or [UNO Breakout Carrier](/hardware/uno-breakout-carrier/). Because the outer silicone bumper lip extends 2 mm below the bottom acrylic base, slide off the silicone bumper first when docking onto carriers wider than the enclosure footprint.

## Conclusion

In this tutorial, you learned about the three-piece design of the UNO Q Enclosure, how to install the UNO Q inside the transparent acrylic shell and silicone bumper, and how to access the board's headers, side ports, and bottom carrier connectors.

## Next Steps

- Read the [UNO Q User Manual](/tutorials/uno-q/user-manual/) to explore all hardware and software capabilities of the board.
- Follow the [UNO Q as a Single-Board Computer](/tutorials/uno-q/single-board-computer/) guide to set up a desktop workstation over USB-C.
- Get started with [Arduino App Lab](/software/app-lab/getting-started/quickstart/) to build and deploy your first application.
