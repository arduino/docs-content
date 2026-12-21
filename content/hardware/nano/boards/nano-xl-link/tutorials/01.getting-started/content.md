---
title: 'Getting Started with Nano XL Link'
difficulty: beginner
compatible-products: [nano-xl-link]
description: 'Set up your Arduino® Nano XL Link board, install its platform in the Arduino IDE, and upload your first sketch.'
tags:
  - Getting started
  - Industrial
  - Zephyr
author: 'José Bagur'
hardware:
  - hardware/nano/boards/nano-xl-link
software:
  - ide-v2
  - web-editor
---

This guide shows you how to set up the Nano XL Link board and start using it. You will connect the board to your computer, install its platform in the Arduino IDE, and upload your first sketch. At the end of the guide, you will find where to go next to explore the board's main features, such as CAN FD, RS-485, and Ethernet.

![ ](assets/hero-banner.png)

## Hardware and Software Requirements

### Hardware Requirements

To follow this guide, you will need the following hardware:

- [Arduino Nano XL Link](https://docs.arduino.cc/hardware/nano-xl-link/) (x1)
- [USB-C® cable](https://store.arduino.cc/products/usb-cable2in1-type-c) (x1)

### Software Requirements

You will also need the following software:

- [Arduino IDE 2.0+](https://www.arduino.cc/en/software) or [Arduino Cloud Editor](https://create.arduino.cc/editor)
- [Arduino Zephyr Boards platform](https://github.com/arduino/ArduinoCore-zephyr) (version 1.2.0 or later)

## Meet the Nano XL Link

The Nano XL Link is a compact microcontroller board designed for industrial and building automation applications. It is based on the [PIC32CK2051SG01144](https://www.microchip.com/en-us/product/pic32ck2051sg01144) microcontroller from Microchip® and integrates three industrial communication transceivers (CAN FD, RS-485, and a 10/100 Ethernet PHY). The board extends the standard Nano pinout through two 2.54 mm double-row headers and operates at +3.3 VDC logic levels.

The main components of the Nano XL Link board are shown in the image below:

![The Nano XL Link main components (top view)](assets/nano-xl-link-main-components.png)

For this guide, you only need to locate the following components on the board:

- **USB-C connector**: Used for programming, power, and serial communication with your computer.
- **User LED**: An orange, user-programmable LED that the example sketch in this guide blinks.
- **Power LED**: A green LED that indicates that the board's +3.3 VDC rail is powered.
- **Reset button**: A push button that resets the microcontroller.

Before connecting anything to the board's headers, keep in mind the following considerations:

<Alert type="warning">

**Important note**: The Nano XL Link operates at +3.3 VDC. When connecting sensors, modules, or shields designed for +5 VDC logic, verify voltage compatibility to avoid component damage.

</Alert>

<Alert type="warning">

**Important note**: The Nano XL Link cannot be inserted directly into a breadboard. Its double-row headers would connect the inner and outer rows of each header, short-circuiting the board's signals. For prototyping, we recommend mounting the board on the [Nano XL Link Connector Carrier](https://docs.arduino.cc/hardware/nano-xl-connector-carrier/) or using female/male jumper wires to connect its pins to a breadboard.

</Alert>

## Setting Up the Board

### Connecting the Board

Connect the Nano XL Link to your computer with a USB-C cable. **The Nano XL Link does not include a cable**, so that you will need a USB-C cable ([available separately here](https://store.arduino.cc/products/usb-cable2in1-type-c)). When the board is powered, its green power LED turns on.

![The Nano XL Link power LED](assets/nano-xl-link-power-led.png)

### Installing the Board Platform

The **`Arduino Zephyr Boards`** platform adds support for the Nano XL Link to the Arduino IDE. It runs Arduino sketches on top of the Zephyr® real-time operating system (RTOS), so sketches use the same Arduino API as other Arduino boards.

To install the platform, open the Arduino IDE and go to **Tools > Board > Boards Manager**, or click the **Boards Manager** icon in the left tab. In the Boards Manager tab, search for `Zephyr` and install version 1.2.0 or later of the `Arduino Zephyr Boards` platform.

![Installing the Arduino Zephyr Boards platform in the Arduino IDE](assets/board-platform.png)

### Selecting the Board and Port

With the platform installed, select the board in **Tools > Board > Arduino Zephyr Boards > Arduino Nano XL Link**. Then, select the port the board is connected to in **Tools > Port**.

![Selecting the Nano XL Link board in the Arduino IDE](assets/board-selection.png)

## Your First Sketch

With the board connected and the platform installed, you can upload your first sketch: the classic `Blink` example. This example verifies that the Nano XL Link connects to your computer, that the Arduino IDE is configured correctly, and that the board works as expected.

Copy and paste the following example sketch into a new Arduino IDE file:

```arduino
/**
Blink Example for the Arduino Nano XL Link Board
Name: nano_xl_link_blink.ino
Purpose: This sketch demonstrates how to blink the built-in
user LED of the Arduino Nano XL Link board.

@author Arduino Product Experience Team
@version 1.0 06/10/26
*/

// Built-in LED pin
#define LED_PIN LED_BUILTIN

void setup() {
  // Initialize serial communication and wait up to 2.5 seconds for a connection
  Serial.begin(115200);
  for (auto startNow = millis() + 2500; !Serial && millis() < startNow; delay(500));

  // Configure LED pin as output
  pinMode(LED_PIN, OUTPUT);

  // Startup message
  Serial.println("- Arduino Nano XL Link - Blink Example started...");
}

void loop() {
  // Turn on the LED, wait 1 second
  digitalWrite(LED_PIN, HIGH);
  Serial.println("- LED on!");
  delay(1000);

  // Turn off the LED, wait 1 second
  digitalWrite(LED_PIN, LOW);
  Serial.println("- LED off!");
  delay(1000);
}
```

The sketch configures the built-in user LED pin (`LED_BUILTIN`) as an output, turns the LED on and off at one-second intervals, and sends a status message through the serial port each time the LED state changes.

To upload the sketch to the board, click **Verify** to compile the sketch and check for errors, then click **Upload** to program the board:

![Uploading a sketch to the Nano XL Link board in the Arduino IDE](assets/verify-upload.png)

You should see the built-in orange user LED of your Nano XL Link board turn on for one second, then turn off for one second, repeating this cycle continuously:

![Onboard orange user LED blinking](assets/blink.gif)

You can also open the Arduino IDE's Serial Monitor (**Tools > Serial Monitor**) and set its baud rate to `115200` to see the status messages the example sketch sends:

![Arduino IDE Serial Monitor output for the Blink example sketch](assets/serial-monitor-1.png)

If the LED blinks and the messages appear in the Serial Monitor, your setup is complete. This example confirms the following:

- The Nano XL Link board is correctly connected.
- The Arduino IDE and the board platform are properly configured.
- USB communication and sketch upload are working.
- The board is functioning correctly.

## Powering the Board

During development, power the Nano XL Link through its USB-C connector, as you did in this guide. Once your project runs without a computer, you can also power the board through the power pins on its headers.

![Power supplies of the Nano XL Link board](assets/power-supplies.png)

The following table summarizes the function of each power supply:

| **Pin** | **Voltage** | **Direction** | **Maximum Current** |                             **Notes**                            |
|:-------:|:-----------:|:-------------:|:-------------------:|:----------------------------------------------------------------:|
|  `VIN`  |  +7-24 VDC  |     Input     |          -          |                   Regulated to +3.3 VDC onboard                  |
|  `3V3`  |   +3.3 VDC  |  Input/Output |     1 A (output)    |          Output of the buck converter, or external input         |
|  `VBUS` |    +5 VDC   |  Input/Output |   500 mA (output)   | Same net as the USB-C +5 VDC; output only when powered via USB-C |
|  `GND`  |      -      |       -       |          -          |                  Five ground pins on the headers                 |

<Alert type="warning">

**Important note**: Power the board from one source at a time. Do not connect a power source to the `3V3` or `VBUS` pins while the board is powered through the USB-C connector or the `VIN` pin, and do not apply voltages outside the +7-24 VDC range to the `VIN` pin, as you could permanently damage the board.

</Alert>

The Nano XL Link does not generate +5 VDC on its own: when the board is powered through the `VIN` or `3V3` pins, the `VBUS` pin carries no voltage. For more details about each power option, refer to the [Powering the Board](https://docs.arduino.cc/tutorials/nano-xl-link/user-manual/#powering-the-board) section of the user manual.

## Next Steps

The [Nano XL Link User Manual](https://docs.arduino.cc/tutorials/nano-xl-link/user-manual/) covers each of the board's features with tested example sketches. These are the sections we recommend exploring next:

- **[LEDs](https://docs.arduino.cc/tutorials/nano-xl-link/user-manual/#leds)**: Control the onboard RGB LED and the user LED.
- **[Pins](https://docs.arduino.cc/tutorials/nano-xl-link/user-manual/#pins)**: Use the digital, analog, and PWM pins of the extended headers.
- **[CAN FD Communication](https://docs.arduino.cc/tutorials/nano-xl-link/user-manual/#can-fd-communication)**: Exchange messages with other devices on a CAN bus.
- **[RS-485 Communication](https://docs.arduino.cc/tutorials/nano-xl-link/user-manual/#rs-485-communication)**: Communicate over long distances with industrial devices.
- **[Ethernet Communication](https://docs.arduino.cc/tutorials/nano-xl-link/user-manual/#ethernet-communication)**: Connect the board to a wired network.
- **[Qwiic Connector](https://docs.arduino.cc/tutorials/nano-xl-link/user-manual/#qwiic-connector)**: Add sensors and actuators, such as the Modulino® nodes, without soldering.

To connect the board to CAN, RS-485, and Ethernet networks, we recommend the [Nano XL Link Connector Carrier](https://docs.arduino.cc/hardware/nano-xl-link/), which provides screw terminals and connectors for the board's signals. Refer to the [Nano XL Link Connector Carrier User Manual](https://docs.arduino.cc/tutorials/nano-xl-connector-carrier/user-manual/) for more information.

The following resources are also available for the board:

- [Nano XL Link pinout](https://docs.arduino.cc/resources/pinouts/ABX00182-full-pinout.pdf)
- [Nano XL Link datasheet](https://docs.arduino.cc/resources/datasheets/ABX00182-datasheet.pdf)
- [Nano XL Link schematics](https://docs.arduino.cc/resources/schematics/ABX00182-schematics.pdf)

## Conclusion

In this guide, you set up the Nano XL Link board from scratch. You connected the board to your computer, installed the `Arduino Zephyr Boards` platform in the Arduino IDE, selected the board and its port, and uploaded the `Blink` example sketch to verify that everything works as expected. You also reviewed the board's power options and the main considerations before connecting external components: its +3.3 VDC logic levels and its double-row headers.

With the board and development environment ready, you can now start using the Nano XL Link's industrial communication interfaces and other features.