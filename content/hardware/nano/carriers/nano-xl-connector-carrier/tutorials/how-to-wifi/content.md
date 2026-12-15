---
title: 'How to Use Wi-Fi with the Nano XL Link Connector Carrier'
difficulty: beginner
compatible-products: [nano-xl-link]
description: 'Learn how to set up the ESP8266 Wi-Fi module and connect your Nano XL Link to Arduino Cloud.'
tags:
  - Wi-Fi
  - Connectivity
  - ESP8266
  - Cloud
author: 'Christopher Méndez'
hardware:
  - hardware/nano/carriers/nano-xl-connector-carrier
  - hardware/nano/carriers/nano-xl-link
software:
  - ide-v1
  - ide-v2
  - web-editor
---

## Overview

### Goals

## Hardware and Software Requirements

![Hardware Required](assets/hardware.png)

### Hardware Requirements

- [Arduino Nano XL Link](https://store.arduino.cc/products/nano-xl-link) (x1)
- [Arduino Nano XL Link Connector Carrier](https://store.arduino.cc/products/nano-xl-connector-carrier) (x1)
- [Arduino Modulino Thermo](https://store.arduino.cc/products/modulino-thermo) (x1) with its Qwiic cable.
- Wi-Fi Module ESP-01 (ESP8266) (x1)
- USB-C® cable (x1)
- Computer with internet access

### Software Requirements

- [Arduino IDE 2.0+](https://www.arduino.cc/en/software)

## Wi-Fi Module

While the Nano XL Link host board does not feature built-in wireless connectivity, the Carrier provides a dedicated 2x4 female header designed specifically to host an **ESP8266 (ESP-01) module**. This lets you easily add Wi-Fi connectivity to your project without external breadboards or complex wiring.

![Wi-Fi Module Connector](assets/wifi-conn.png)

The header directly interfaces the ESP-01 module with the microcontroller's `UART1` bus. The Zephyr core natively includes a `WiFi` library tailored to communicate with this module seamlessly, translating standard Arduino networking commands into the AT commands required by the ESP8266.

**Hardware Prerequisites:**

To ensure stable communication, the ESP-01 module plugged into the carrier **must** be flashed with an **AT firmware version of 1.7.x or newer**. Older firmware versions may not support the full AT command set used by the Zephyr core's Wi-Fi library, which can cause connection timeouts or initialization failures.

![ESP-01 Installation](assets/wifi-module.png)

The header **J5** provides connections to an ESP-01 Wi-Fi module via UART1 and GPIOs.

| Pin | Function | Pin | Function |
| --- | -------- | --- | -------- |
| 1   | UART1_RX | 2   | GND      |
| 3   | D6       | 4   | D4       |
| 5   | D7       | 6   | D2       |
| 7   | +3V3     | 8   | UART1_TX |

**Leveraging the Wi-Fi Library:**

Because the underlying Zephyr architecture handles the UART-to-AT command translation internally, you can use the standard `WiFi.h` library just as you would on any native Wi-Fi Arduino board.

The ESP8266 can be flashed with the proper __AT Firmware__ using the `SerialBridge` sketch inside the __WiFi__ examples. With the Nano XL Link and the ESP8266 mounted on the carrier, flash the sketch and follow the steps below:

Download these files from the SDK's `v3.0.5` tag:

- [`bin/boot_v1.7.bin`](https://github.com/espressif/ESP8266_NONOS_SDK/raw/v3.0.5/bin/boot_v1.7.bin)
- [`bin/at/512+512/user1.1024.new.2.bin`](https://github.com/espressif/ESP8266_NONOS_SDK/raw/v3.0.5/bin/at/512%2B512/user1.1024.new.2.bin)
- [`bin/esp_init_data_default_v08.bin`](https://github.com/espressif/ESP8266_NONOS_SDK/raw/v3.0.5/bin/esp_init_data_default_v08.bin)
- [`bin/blank.bin`](https://github.com/espressif/ESP8266_NONOS_SDK/raw/v3.0.5/bin/blank.bin)

**Flash with esptool**

```bash
esptool --chip esp8266 --port <PORT> --baud 115200 --before default-reset --after hard-reset \
    write-flash --flash-mode dout --flash-freq 40m --flash-size 1MB \
    0x00000 boot_v1.7.bin \
    0x01000 user1.1024.new.2.bin \
    0x7e000 blank.bin \
    0xfc000 esp_init_data_default_v08.bin \
    0xfe000 blank.bin
```

After a successful firmware flashing, you can leverage Wi-Fi connectivity with ease.