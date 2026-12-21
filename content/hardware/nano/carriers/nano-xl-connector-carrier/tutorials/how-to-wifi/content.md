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

In this tutorial, you will learn how to add wireless connectivity to the **Nano XL Link** using an **ESP8266 (ESP-01)** Wi-Fi module. You will flash the required AT firmware onto the module, verify network connectivity, and build a complete IoT application that reads temperature data from a **Modulino Thermo** sensor and streams it live to **Arduino Cloud** over MQTT.

### Goals

- Flash the ESP-01 module with AT firmware v1.7.x+ using the `SerialBridge` sketch and `esptool`.
- Verify Wi-Fi communication between the Nano XL Link and the ESP-01 module using the Zephyr `WiFi` library.
- Configure a Manual Device, Thing, and live Dashboard in Arduino Cloud.
- Stream real-time temperature readings from a Modulino Thermo sensor to Arduino Cloud over TLS/MQTT.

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
- [Arduino Cloud](https://cloud.arduino.cc/)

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

![SerialBridge example](assets/serialbridge-ex.png)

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

![Network scanning example output](assets/wifi-scan.png)

Once the available networks appear in the Serial Monitor, you are ready to connect your board to Arduino Cloud. If you encounter any issues, refer to the [Troubleshooting](#troubleshooting) section.

## Arduino Cloud Integration

In this section, you will connect the **Nano XL Link Connector Carrier** directly to **Arduino Cloud** over Wi-Fi using the ESP-01 module and a **Modulino Thermo** temperature and humidity sensor.

Because the ESP-01 is configured as a custom Wi-Fi interface rather than a natively supported `ArduinoIoTCloud` board, this example connects directly to the Arduino Cloud MQTT broker over TLS (`ZephyrSSLClient` + `ArduinoMqttClient`). By authenticating as a manually configured device, your board will appear **Online** in Arduino Cloud and stream live temperature readings directly to a real-time Dashboard every 60 seconds.

### Hardware Setup

Connect the **Modulino Thermo** to the **Qwiic (I2C)** connector on the Nano XL Link Connector Carrier using a standard Qwiic cable. Ensure the ESP-01 Wi-Fi module (flashed with AT firmware) is seated in the carrier's 2x4 Wi-Fi header.

![Nano XL Link Connector Carrier with ESP-01 and Modulino Thermo Wiring Diagram](assets/example-wiring.png)

#### Powering the System

Once your sketch is uploaded, the Nano XL Link Connector Carrier can be powered either through the **Nano XL Link's USB-C® port** (ideal for development and Serial Monitor debugging) or via the carrier's **7–24 VDC screw terminal block** for standalone and industrial deployments.

### Prerequisites

* An active **Arduino Cloud** account. If you do not have one yet, [create a free Arduino Cloud account here](https://cloud.arduino.cc/).
* The following libraries installed via the Arduino IDE Library Manager: `ArduinoMqttClient` and `Arduino_Modulino`.

### Step 1: Configure Arduino Cloud

1. **Create a Thing**
   * Log in to [Arduino Cloud](https://app.arduino.cc/) and navigate to **Things** in the left sidebar.
   * Click **+ CREATE THING** to create a new Thing (call it for example, `Nano XL Link Sensor`).
  
   ![Thing Creation](assets/create-thing.png)

2. **Add the `temperature` Variable**
   * Inside your new Thing, click **+ Variable > Smart Home > Temperature Sensor** to create a cloud variable.
   * Set the **Name** to `temperature`.

   ![Variable Configuration](assets/variable-create.gif)

3. **Create a Manual Device ("Any Device")**
   * In the left sidebar, go to **Devices** and click **New Device**.
   * Select **Any Device** (manually configured / third-party device).
   * Give your device a name (for example, `Nano XL Link`) and click **Continue**.

   ![Arduino Cloud Select Any Device](assets/device-create.gif)

4. **Save Your Device Credentials**
   * Arduino Cloud will generate a **Device ID** and a **Secret Key**.
   * **Important:** Save both keys immediately or download the generated **PDF** file. The Client Secret is only displayed once and cannot be retrieved later.

   ![Device Credentials](assets/credentials.png)

5. **Copy Your Thing ID**
   * While inside your Thing, click the **Info `(i)`** icon in the left panel and copy the **Thing ID**. You will need this value for the sketch.

   ![Thing ID Info Panel](assets/thing-id.png)

### Step 2: Configure and Upload the Sketch

Copy the sketch below into the Arduino IDE and update the credential placeholders before uploading:

* **`ssid`** and **`pass`**: Your local Wi-Fi network credentials.
* **`deviceId`**: Paste the **Client ID** of your Manual Device.
* **`secretKey`**: Paste the **Client Secret** of your Manual Device.
* **`thingId`**: Paste the **Thing ID** copied from the Thing info `(i)` panel.
* **`variableName`**: Confirm it is set to `"temperature"` to match the variable name in your Thing.

```cpp
#include <WiFi.h>
#include <ZephyrSSLClient.h>
#include <ArduinoMqttClient.h>
#include <Arduino_Modulino.h>

// Create Modulino Thermo object instance
ModulinoThermo thermo;

// --- Wi-Fi Credentials ---
char ssid[] = "YOUR_WIFI_SSID";
char pass[] = "YOUR_WIFI_PASSWORD";

// --- Arduino Cloud Credentials (Manual Device + Thing) ---
const char deviceId[]     = "YOUR_DEVICE_ID";    // Client ID from Manual Device
const char secretKey[]    = "YOUR_SECRET_KEY";   // Client Secret from Manual Device
const char thingId[]      = "YOUR_THING_ID";     // Thing ID from Arduino Cloud
const char variableName[] = "temperature";       // Variable name defined in the Thing

// --- Arduino Cloud MQTT Broker Configuration ---
const char broker[] = "iot.arduino.cc";
const int port = 8884;

// Amazon Root CA 1 (valid until 2038)
const char arduino_cloud_root_ca[] =
  "-----BEGIN CERTIFICATE-----\n"
  "MIIDQTCCAimgAwIBAgITBmyfz5m/jAo54vB4ikPmljZbyjANBgkqhkiG9w0BAQsF\n"
  "ADA5MQswCQYDVQQGEwJVUzEPMA0GA1UEChMGQW1hem9uMRkwFwYDVQQDExBBbWF6\n"
  "b24gUm9vdCBDQSAxMB4XDTE1MDUyNjAwMDAwMFoXDTM4MDExNzAwMDAwMFowOTEL\n"
  "MAkGA1UEBhMCVVMxDzANBgNVBAoTBkFtYXpvbjEZMBcGA1UEAxMQQW1hem9uIFJv\n"
  "b3QgQ0EgMTCCASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoCggEBALJ4gHHKeNXj\n"
  "ca9HgFB0fW7Y14h29Jlo91ghYPl0hAEvrAIthtOgQ3pOsqTQNroBvo3bSMgHFzZM\n"
  "9O6II8c+6zf1tRn4SWiw3te5djgdYZ6k/oI2peVKVuRF4fn9tBb6dNqcmzU5L/qw\n"
  "IFAGbHrQgLKm+a/sRxmPUDgH3KKHOVj4utWp+UhnMJbulHheb4mjUcAwhmahRWa6\n"
  "VOujw5H5SNz/0egwLX0tdHA114gk957EWW67c4cX8jJGKLhD+rcdqsq08p8kDi1L\n"
  "93FcXmn/6pUCyziKrlA4b9v7LWIbxcceVOF34GfID5yHI9Y/QCB/IIDEgEw+OyQm\n"
  "jgSubJrIqg0CAwEAAaNCMEAwDwYDVR0TAQH/BAUwAwEB/zAOBgNVHQ8BAf8EBAMC\n"
  "AYYwHQYDVR0OBBYEFIQYzIU07LwMlJQuCFmcx7IQTgoIMA0GCSqGSIb3DQEBCwUA\n"
  "A4IBAQCY8jdaQZChGsV2USggNiMOruYou6r4lK5IpDB/G/wkjUu0yKGX9rbxenDI\n"
  "U5PMCCjjmCXPI6T53iHTfIUJrU6adTrCC2qJeHZERxhlbI1Bjjt/msv0tadQ1wUs\n"
  "N+gDS63pYaACbvXy8MWy7Vu33PqUXHeeE6V/Uq2V8viTO96LXFvKWlJbYK8U90vv\n"
  "o/ufQJVtMVT8QtPHRh8jrdkPSHCa2XV4cdFyQzR1bldZwgJcJmApzyMZFo6IQ6XU\n"
  "5MsI+yMRQ+hDKXJioaldXgjUkK642M4UwtBV8ob2xJNDd2ZhwLnoQdeXeGADbkpy\n"
  "rqXRfboQnoZsG4q5WTP468SQvvG5\n"
  "-----END CERTIFICATE-----\n";

// Wrapper to automatically pass the Root CA certificate to ArduinoMqttClient
class CloudSSLClient : public ZephyrSSLClient {
public:
  int connect(const char* host, uint16_t port) override {
    return ZephyrSSLClient::connect(host, port, arduino_cloud_root_ca);
  }
};

CloudSSLClient sslClient;
MqttClient mqttClient(sslClient);

String publishTopic;
unsigned long lastPublish = 0;
const unsigned long publishInterval = 60000;  // Publish every 60 seconds

void setup() {
  Serial.begin(115200);

  // Initialize Modulino I2C communication over the Carrier's Qwiic bus
  Modulino.begin(Wire1);

  // Detect and connect to the temperature/humidity sensor module
  if (!thermo.begin()) {
    Serial.println("Error: Modulino Thermo not found! Check the Qwiic connection.");
    while (true) {
      delay(1000);
    }
  }

  // Check for the ESP-01 Wi-Fi module
  if (WiFi.status() == WL_NO_SHIELD) {
    Serial.println("ESP-01 module not detected!");
    while (true) {
      delay(1000);
    }
  }

  // Connect to the Wi-Fi network
  Serial.print("Connecting to Wi-Fi: ");
  Serial.println(ssid);
  while (WiFi.begin(ssid, pass) != WL_CONNECTED) {
    Serial.print(".");
    delay(3000);
  }
  Serial.println("\nConnected to Wi-Fi!");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());

  // Official Arduino Cloud topic for outbound Thing data
  publishTopic = "/a/t/" + String(thingId) + "/e/o";

  // Configure MQTT device credentials
  mqttClient.setId(deviceId);
  mqttClient.setUsernamePassword(deviceId, secretKey);

  connectMQTT();
}

void loop() {
  // Keep the MQTT connection alive (required to remain Online)
  if (!mqttClient.connected()) {
    connectMQTT();
  }
  mqttClient.poll();

  // Publish a new temperature reading every 60 seconds
  if (millis() - lastPublish >= publishInterval) {
    lastPublish = millis();

    float temperature = thermo.getTemperature();
    Serial.print("Publishing temperature: ");
    Serial.println(temperature);

    publishSenMLFloat(variableName, temperature);
  }
}

void connectMQTT() {
  Serial.print("Connecting to Arduino Cloud MQTT broker...");
  while (!mqttClient.connect(broker, port)) {
    Serial.print(" failed! Error code = ");
    Serial.println(mqttClient.connectError());
    delay(3000);
    Serial.print("Retrying...");
  }
  Serial.println(" Connected!");
}

// Encodes [{ 0: name, 2: value }] into the SenML-CBOR binary format required by Arduino Cloud
void publishSenMLFloat(const char* name, float value) {
  uint8_t nameLen = strlen(name);
  if (nameLen > 23) nameLen = 23;  // Limit for 1-byte CBOR text string header

  uint8_t payload[64];
  unsigned long idx = 0;

  payload[idx++] = 0x81;            // Array of 1 element
  payload[idx++] = 0xA2;            // Map of 2 key-value pairs
  payload[idx++] = 0x00;            // Key 0 = "n" (variable name)
  payload[idx++] = 0x60 | nameLen;  // Text string of length nameLen
  memcpy(&payload[idx], name, nameLen);
  idx += nameLen;

  payload[idx++] = 0x02;  // Key 2 = "v" (numeric value)
  payload[idx++] = 0xFA;  // IEEE 754 32-bit float (big-endian)

  uint32_t bits;
  memcpy(&bits, &value, sizeof(bits));
  payload[idx++] = (bits >> 24) & 0xFF;
  payload[idx++] = (bits >> 16) & 0xFF;
  payload[idx++] = (bits >> 8) & 0xFF;
  payload[idx++] = bits & 0xFF;

  mqttClient.beginMessage(publishTopic, idx);
  mqttClient.write(payload, idx);
  mqttClient.endMessage();
}
```

After uploading the sketch to the Nano XL Link, open the **Serial Monitor** at `115200` baud to monitor the connection and measurement process. The board will print its assigned IP address and confirm once it successfully connects to the Arduino Cloud MQTT broker. Every 60 seconds, it will sample the temperature from the Modulino Thermo and publish the reading to Arduino Cloud.

![Serial Monitor](assets/sketch-monitor.png)

### Step 3: Create a Live Dashboard

1. Navigate to **Dashboards** in the left sidebar and click **+ Dashboard**.
2. Name your dashboard (for example, `Nano XL Link Monitor`).
3. Click **Add** and insert the following two widgets, linking both to the `temperature` variable from your Thing:
   * **Value** widget (displays the latest temperature reading).
   * **Chart** (Graph) widget (plots temperature trends over time).

![Dashboard with Value and Chart Widgets](assets/dashboard.png)

## Troubleshooting

* **Wi-Fi network not found or fails to connect:** The ESP8266 (ESP-01) module only supports **2.4 GHz** Wi-Fi networks. Verify that your router has a 2.4 GHz band enabled and that your SSID and password are entered correctly.
* **Serial Monitor prints `ESP-01 module not detected!`:** This usually indicates that the ESP-01 is not flashed with the required AT firmware (`v1.7.x` or newer) or is not firmly seated in header **J5**. Double-check the module orientation and repeat the [Module Firmware Flashing](#module-firmware-flashing) steps.
* **Serial Monitor prints `Error: Modulino Thermo not found!`:** The board cannot detect the sensor on the Qwiic (`Wire1`) I2C bus. Check that the Qwiic cable is securely plugged into both the carrier and the Modulino Thermo module.
* **MQTT broker connection fails or Dashboard does not update:** Verify that your `deviceId` (Client ID), `secretKey` (Client Secret), and `thingId` match your Arduino Cloud configuration, and confirm that your manual device is properly attached to the Thing.

## Conclusion

With the ESP-01 module flashed and connected to Arduino Cloud via MQTT, your Nano XL Link is now capable of secure, real-time cloud telemetry. This setup provides a reliable foundation for remote monitoring applications while keeping the carrier's industrial interfaces and Qwiic expansion bus available for additional sensors and actuators.

### Next Steps

* **Monitor Humidity Readings:** The Modulino Thermo also measures relative humidity. Create a second variable (e.g., `humidity`) in your Arduino Cloud Thing and call `publishSenMLFloat("humidity", thermo.getHumidity())` inside your `loop()` to track both metrics on your Dashboard.
* **Connect to Smart Assistants (Google Home / Alexa):** Because the `temperature` variable uses the **Smart Home > Temperature Sensor** type, you can link your Arduino Cloud account to **Google Home** or **Amazon Alexa** to check live temperature readings by voice or directly from your smartphone app.

