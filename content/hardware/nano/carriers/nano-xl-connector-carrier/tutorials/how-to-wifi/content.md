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

The header **J5** provides connections to the ESP-01 Wi-Fi module via UART1 and GPIOs.

| Pin | Function | Pin | Function |
| --- | -------- | --- | -------- |
| 1   | UART1_RX | 2   | GND      |
| 3   | D6       | 4   | D4       |
| 5   | D7       | 6   | D2       |
| 7   | +3V3     | 8   | UART1_TX |

### Module Firmware Flashing

To ensure stable communication, the ESP-01 module plugged into the carrier **must** be flashed with an **AT firmware version of 1.7.x or newer**. Older firmware versions may not support the full AT command set used by the Zephyr core's Wi-Fi library, which can cause connection timeouts or initialization failures.

![ESP-01 Installation](assets/wifi-module.png)

The ESP8266 can be flashed with the required **AT Firmware** using the `SerialBridge` sketch available in the **WiFi** examples in the Arduino IDE.

![SerialBridge example](assets/)

With the Nano XL Link and the ESP8266 mounted on the carrier, upload the sketch to the board and follow the steps below:

1. Download the following firmware files from the SDK's `v3.0.5` release and save them in a dedicated folder:

- [`bin/boot_v1.7.bin`](https://github.com/espressif/ESP8266_NONOS_SDK/raw/v3.0.5/bin/boot_v1.7.bin)
- [`bin/at/512+512/user1.1024.new.2.bin`](https://github.com/espressif/ESP8266_NONOS_SDK/raw/v3.0.5/bin/at/512%2B512/user1.1024.new.2.bin)
- [`bin/esp_init_data_default_v08.bin`](https://github.com/espressif/ESP8266_NONOS_SDK/raw/v3.0.5/bin/esp_init_data_default_v08.bin)
- [`bin/blank.bin`](https://github.com/espressif/ESP8266_NONOS_SDK/raw/v3.0.5/bin/blank.bin)

2. Download the latest [`esptool`](https://github.com/espressif/esptool/releases) release for your operating system, extract the archive, and place the executable in the same folder as the firmware files.
3. Open a terminal in that folder and run the following command to flash the module (replace `<PORT>` with your board's actual serial port, e.g., `COM5` on Windows or `/dev/ttyACM0` on Linux/macOS):

```bash
esptool --chip esp8266 --port <PORT> --baud 115200 --before default-reset --after hard-reset \
    write-flash --flash-mode dout --flash-freq 40m --flash-size 1MB \
    0x00000 boot_v1.7.bin \
    0x01000 user1.1024.new.2.bin \
    0x7e000 blank.bin \
    0xfc000 esp_init_data_default_v08.bin \
    0xfe000 blank.bin
```

Once the flashing process completes successfully, your ESP8266 module is ready to provide Wi-Fi connectivity.

**Leveraging the Wi-Fi Library:**

Because the underlying Zephyr architecture handles the UART-to-AT command translation internally, you can use the standard `WiFi.h` library just as you would on any native Wi-Fi Arduino board.

### Quick Connectivity Test

Before connecting to Arduino Cloud, verify that the Nano XL Link and the ESP-01 module are communicating properly using a built-in network scan sketch:

1. In the Arduino IDE, open **File > Examples > WiFi > ScanNetworksAdvanced**.
2. Upload the sketch to your board and open the **Serial Monitor**.
3. If the setup is working correctly, the board will list all nearby Wi-Fi networks along with their signal strength (RSSI) and encryption type, as shown below:

![Network scanning example](assets/wifi-scan-example.png)

Once the available networks appear in the Serial Monitor, you are ready to connect your board to Arduino Cloud. If you encounter any issues, refer to the [Troubleshooting](#troubleshooting) section.

## Arduino Cloud Integration

