---
identifier: AKX00082
title: Arduino® UNO Q Discovery Kit +AI
type: maker
author: Taddy Ho Chung
---

![](assets/featured.png)

# English

# Description

Master edge AI hands-on with the Arduino® UNO Q Discovery Kit +AI, an all-in-one STEAM-aligned learning solution written and tested specifically for educators. At the core of this kit is the Arduino UNO Q (4 GB), which pairs a Qualcomm® Dragonwing™ QRB2210 microprocessor running Debian Linux with an STMicroelectronics STM32U585 microcontroller for real-time control. Combined with the Arduino USB Camera with built-in microphone, the Arduino USB-C® Hub (8-in-1), five Arduino® Modulino™ nodes, and a standards-aligned AI curriculum, this kit simplifies setup and enables educators to deploy real-world AI applications directly in the classroom.

# Target Areas

Edge AI education, STEM and STEAM curriculum delivery, vocational and technical training, professional upskilling, AI literacy programs, computer vision teaching, rapid prototyping

# Contents

## Application Examples

The Arduino UNO Q Discovery Kit +AI is designed to teach and apply edge AI in classrooms, vocational training and professional upskilling. With Linux and real-time control on a single board and a curriculum aligned with international standards, this kit enables educators to guide learners from basic digital literacy through to deployed AI applications on the same hardware.

Discover how the Arduino UNO Q Discovery Kit +AI can support your teaching and development work through the following application examples:

- **Edge AI Applications**: Deploy face detection, person classification, sound recognition, anomaly detection, image classification and keyword spotting, all running on the device in a school environment.

- **Primary Education and Digital Literacy**: Teach basic computer operations, guided block-based programming, netiquette alongside hands-on computing tasks, simple Arduino input and output activities with LEDs, buttons and sensors, and the creation of simple web pages and JavaScript applications.

- **Secondary School and University**: Move learners from browsing the web to building it, integrating Arduino sensors into small web dashboards, training compact machine learning models directly on the device, deploying object detection or sensor-fusion AI, and building embedded systems with real-time constraints.

- **Professional Upskilling and Tech Academies**: Support adult learners, career switchers and self-taught makers through tiered learning paths that progress from computer literacy and block programming into Arduino projects, Linux exploration, Python, JavaScript, IoT and embedded systems.

- **Research and Prototyping**: Allow engineering and R&D teams to build and test proof-of-concept solutions involving AI, computer vision or advanced control systems.

- **Institutional Programs**: Support large-scale curriculum adoption in education systems, policy-driven modernization programs in the public sector, and prototyping and technology validation in universities, research institutes and corporate R&D departments.

## Features

### Kit Contents

The Arduino UNO Q Discovery Kit +AI includes all the hardware components necessary to follow the learning path, from first setup through to deployed AI applications. Below is the list of included items and their main features and specifications:

![The Arduino UNO Q Discovery Kit +AI components.](assets/kit-components.png)

- Arduino UNO Q, 4 GB RAM and 32 GB eMMC (SKU: ABX00173) (x1)
- Arduino USB Camera (SKU: TPX00246) (x1)
- Arduino USB-C® Hub (8 in 1) (SKU: TPX00241) (x1)
- Arduino® Modulino™ Buttons (SKU: ABX00110) (x1)
- Arduino® Modulino™ Buzzer (SKU: ABX00108) (x1)
- Arduino® Modulino™ Thermo (SKU: ABX00103) (x1)
- Arduino® Modulino™ Movement (SKU: ABX00101) (x1)
- Arduino® Modulino™ Light (SKU: ABX00111) (x1)
- Arduino USB-C® Cable (24-pin, 1 m) (SKU: TPX00243) (x1)
- Qwiic cables (x5), one per Arduino Modulino® node

#### Arduino UNO Q (SKU: ABX00173)

The Arduino UNO Q is a single-board computer that combines the Qualcomm® Dragonwing™ QRB2210 microprocessor, a quad-core Arm® Cortex®-A53 running Debian Linux, with the STMicroelectronics STM32U585 microcontroller, an Arm® Cortex®-M33 running Arduino Core on Zephyr OS.

The two processors communicate through Bridge, Arduino's Remote Procedure Call library, allowing sketches on the microcontroller to use Linux services while Linux applications drive real-time peripherals. The board keeps the classic UNO form factor and header layout, so it remains compatible with existing UNO shields and accessories.

![The Arduino UNO Q board](assets/ABX00173.png)

Below is a summary of the most important technical specifications of the Arduino UNO Q board:

| **Feature**           | **Specification**                                                           |
|-----------------------|-----------------------------------------------------------------------------|
| **Microprocessor**    | Qualcomm® Dragonwing™ QRB2210, quad-core Arm® Cortex®-A53 @ 2.0 GHz, 64-bit |
| **GPU**               | Adreno™ 702 @ 845 MHz                                                       |
| **Microcontroller**   | STMicroelectronics STM32U585, Arm® Cortex®-M33 up to 160 MHz                |
| **Memory**            | 4 GB LPDDR4X SDRAM, 2 MB Flash and 786 kB SRAM on the microcontroller       |
| **Storage**           | 32 GB eMMC                                                                  |
| **Connectivity**      | Wi-Fi® 5 dual-band 2.4 GHz and 5 GHz, Bluetooth® 5.1, on-board antenna      |
| **USB Connector**     | USB-C® with host and device role switching, power role switch, video output |
| **Camera**            | USB camera support, MIPI CSI-2 lanes on JMEDIA header                       |
| **Video**             | DisplayPort Alt Mode over USB-C®, MIPI DSI lanes on JMEDIA header           |
| **Audio**             | Microphone in, headphone out and line out on JMISC header                   |
| **Interfaces**        | I²C, I3C, SPI, UART, PWM, CAN, PSSI, GPIO, ADC, JTAG                        |
| **User Interface**    | RGB LEDs (x4), 8 x 13 blue LED matrix, power button                         |
| **Operating Systems** | Debian Linux on the MPU, Arduino Core on Zephyr OS on the MCU               |
| **Containerization**  | Docker and Docker Compose support                                           |
| **Input Voltage**     | +5 VDC at 3 A via USB-C®, +7 to +24 VDC via VIN                             |
| **Board Dimensions**  | 68.58 mm x 53.34 mm                                                         |

> [!NOTE]
> **Note:** For detailed information about the Arduino UNO Q board, please refer to its corresponding documentation available on Arduino Docs: [Arduino UNO Q Official Documentation](https://docs.arduino.cc/hardware/uno-q/) **[1]**

#### Arduino USB Camera (SKU: TPX00246)

The Arduino USB Camera is a compact, plug-and-play USB camera built around the Sony IMX376 image sensor. It delivers up to 3840 x 2160 video with autofocus, an integrated LED ring light and a built-in microphone. The camera is compliant with the USB Video Class (UVC) standard and works without additional drivers, capturing frames directly on the Linux side of the UNO Q for on-device image classification.

![The Arduino USB Camera](assets/TPX00246.png)

Below is a summary of the most important technical specifications of the Arduino USB Camera:

| **Feature**              | **Specification**                                                                     |
|--------------------------|---------------------------------------------------------------------------------------|
| **Image Sensor**         | Sony IMX376 CMOS image sensor, 1/2.8" optical format                                  |
| **Effective Resolution** | 8 MP, 3840 (H) x 2160 (V)                                                             |
| **Pixel Size**           | 1.0 µm native, 2.0 µm with 4-in-1 binning                                             |
| **Video Output**         | Up to 3840 x 2160 at 30 fps in MJPEG, with lower resolutions also available at 30 fps |
| **Output Formats**       | MJPEG and YUY2 (YUYV) uncompressed                                                    |
| **Lens**                 | Fixed lens, F/2.0 aperture                                                            |
| **Field of View**        | 80° diagonal, 63° horizontal, 50° vertical                                            |
| **Focus**                | Autofocus, from 20 cm to infinity                                                     |
| **Shutter**              | Electronic rolling shutter                                                            |
| **Integrated Lighting**  | LED ring light, 4000 lux, warm white (3000 to 3500 K) and cool white (6000 to 6500 K) |
| **Microphone**           | Integrated single analog microphone, exposed as a USB Audio Class device              |
| **Interface**            | USB 2.0 High Speed, USB-A connector                                                   |
| **Driver Support**       | USB Video Class compliant, driver-free and plug-and-play                              |
| **Power Supply**         | USB bus-powered, +5 VDC                                                               |
| **Dimensions**           | 70 mm x 40 mm x 90 mm                                                                 |
| **Weight**               | 105 g                                                                                 |

> [!NOTE]
> **Note:** The Arduino USB Camera uses a USB-A connector. The Arduino UNO Q provides a single USB-C® port, so the camera connects to the UNO Q through the included Arduino USB-C® Hub (8 in 1).

> [!NOTE]
> **Note:** For detailed information about the Arduino USB Camera, including the full list of supported resolutions and frame rates, please refer to its corresponding documentation available on Arduino Docs: [Arduino USB Camera Official Documentation](https://docs.arduino.cc/hardware/usb-camera/) **[7]**

#### Arduino USB-C® Hub (8 in 1) (SKU: TPX00241)

The Arduino USB-C® Hub (8 in 1) is a compact multiport adapter that expands a single USB-C® port into eight functional interfaces, including power delivery, USB data ports, HDMI video output, Ethernet connectivity and SD/TF card readers. In this kit, it connects the USB-A camera to the Arduino UNO Q. When the UNO Q is used in desktop mode, the hub allows a display, keyboard, mouse and the camera to be connected simultaneously.

![The Arduino USB-C® Hub (8 in 1)](assets/TPX00241.png)

Below is a summary of the most important technical specifications of the Arduino USB-C® Hub (8 in 1):

| **Feature**          | **Specification**                                         |
|----------------------|-----------------------------------------------------------|
| **Upstream Port**    | USB-C®                                                    |
| **USB-C® PD Port**   | 65 W Power Delivery (x1)                                  |
| **USB-C® Data Port** | 480 Mbps (x1)                                             |
| **USB-A Ports**      | USB-A 2.0 at 480 Mbps (x1), USB-A 3.0 at 5 Gbps (x1)      |
| **HDMI Port**        | 4K at 30 Hz, 3840 x 2160 (x1)                             |
| **Ethernet Port**    | RJ45, 10/100 Mbps (x1)                                    |
| **Card Readers**     | SD card reader (x1), TF microSD card reader (x1), USB 2.0 |
| **Cable Length**     | 175 mm                                                    |
| **Dimensions**       | 119 mm x 27.8 mm x 16 mm                                  |
| **Weight**           | 60 g                                                      |

> [!WARNING]
> **Important Note:** The hub requires external power delivery through its USB-C® PD port. Use a power supply providing at least 5 V at 3 A for stable operation of the connected peripherals. For use with multiple high-power devices, a 65 W Power Delivery charger is recommended.

> [!NOTE]
> **Note:** For detailed information about the Arduino USB-C® Hub (8 in 1), please refer to its corresponding documentation available on Arduino Docs: [Arduino USB-C® Hub (8 in 1) Official Documentation](https://docs.arduino.cc/hardware/usb-c-hub/) **[8]**

#### Arduino Modulino® Buttons (SKU: ABX00110)

The Arduino Modulino® Buttons is a compact input module featuring three SPST push-buttons and three indicator LEDs, driven by an on-board STM32C011F4 microcontroller. It is designed for projects that require user interaction, menu navigation or quick control inputs. The module connects via the Qwiic interface for simple integration with the Arduino UNO Q and can be daisy-chained with other Arduino Modulino® nodes.

![The Arduino Modulino® Buttons module](assets/ABX00110.png)

Below is a summary of the most important technical specifications of the Arduino Modulino® Buttons module:

| **Feature**               | **Specification**                                                   |
|---------------------------|---------------------------------------------------------------------|
| **Microcontroller**       | STM32C011F4                                                         |
| **User Inputs**           | SPST push-buttons (x3)                                              |
| **LEDs**                  | Indicator LEDs (x3), controlled by the MCU                          |
| **Resolution**            | 12-bit ADC                                                          |
| **Supply Voltage**        | 3.3 V via the Qwiic interface, 2.0 V to 3.6 V microcontroller range |
| **Current Consumption**   | 2.5 mA per LED, 3.4 mA microcontroller idle                         |
| **Interface**             | I²C via Qwiic connector, default address 0x7C                       |
| **Operating Temperature** | -40 °C to +85 °C                                                    |
| **Dimensions**            | 41 mm x 25.36 mm                                                    |

> [!NOTE]
> **Note:** For detailed information about the Arduino Modulino® Buttons module, please refer to its corresponding documentation available on Arduino Docs: [Arduino Modulino® Buttons Official Documentation](https://docs.arduino.cc/hardware/modulino-buttons/) **[2]**

#### Arduino Modulino® Buzzer (SKU: ABX00108)

The Arduino Modulino® Buzzer is a compact actuator module that generates sound alerts and tones through I²C control, driven by an on-board STM32C011F4 microcontroller. It is designed for audible notifications, alarm systems and simple musical applications. The module connects via the Qwiic interface for simple integration with the Arduino UNO Q and can be daisy-chained with other Arduino Modulino® nodes.

![The Arduino Modulino® Buzzer module](assets/ABX00108.png)

Below is a summary of the most important technical specifications of the Arduino Modulino® Buzzer module:

| **Feature**               | **Specification**                                                   |
|---------------------------|---------------------------------------------------------------------|
| **Microcontroller**       | STM32C011F4                                                         |
| **Actuator**              | PKLCS1212E4001 buzzer                                               |
| **Supply Voltage**        | 3.3 V via the Qwiic interface, 2.0 V to 3.6 V microcontroller range |
| **Current Consumption**   | 6.4 mA typical with the buzzer active                               |
| **Interface**             | I²C via Qwiic connector, default address 0x3C                       |
| **Operating Temperature** | -40 °C to +85 °C                                                    |
| **Dimensions**            | 41 mm x 25.36 mm                                                    |

> [!NOTE]
> **Note:** For detailed information about the Arduino Modulino® Buzzer module, please refer to its corresponding documentation available on Arduino Docs: [Arduino Modulino® Buzzer Official Documentation](https://docs.arduino.cc/hardware/modulino-buzzer/) **[3]**

#### Arduino Modulino® Thermo (SKU: ABX00103)

The Arduino Modulino® Thermo is a compact environmental-sensing module featuring the HS3003 temperature and humidity sensor. It is designed for environmental monitoring, indoor climate control and IoT applications. The module connects via the Qwiic interface for simple integration with the Arduino UNO Q and can be daisy-chained with other Arduino Modulino® nodes.

![The Arduino Modulino® Thermo module](assets/ABX00103.png)

Below is a summary of the most important technical specifications of the Arduino Modulino® Thermo module:

| **Feature**               | **Specification**                             |
|---------------------------|-----------------------------------------------|
| **Sensor**                | HS3003                                        |
| **Measurement Range**     | 0 to 100% RH, -40 °C to +125 °C               |
| **Accuracy**              | ±2.8% RH, ±0.25 °C                            |
| **Resolution**            | 14-bit humidity, 14-bit temperature           |
| **Supply Voltage**        | 3.3 V via the Qwiic interface                 |
| **Current Consumption**   | 24.4 µA at 14-bit resolution and 3.3 V        |
| **Interface**             | I²C via Qwiic connector, default address 0x44 |
| **Operating Temperature** | -40 °C to +125 °C                             |
| **Dimensions**            | 41 mm x 25.36 mm                              |

> [!NOTE]
> **Note:** For detailed information about the Arduino Modulino® Thermo module, please refer to its corresponding documentation available on Arduino Docs: [Arduino Modulino® Thermo Official Documentation](https://docs.arduino.cc/hardware/modulino-thermo/) **[4]**

#### Arduino Modulino® Movement (SKU: ABX00101)
 
The Arduino Modulino® Movement is a compact motion-sensing module featuring the LSM6DSOXTR sensor, which measures acceleration and rotation. It is designed for gesture recognition, pedometer and vibration monitoring applications. The module connects via the Qwiic interface for simple integration with the Arduino UNO Q and can be daisy-chained with other Arduino Modulino® nodes.
 
![The Arduino Modulino® Movement module](assets/ABX00101.png)
 
Below is a summary of the most important technical specifications of the Arduino Modulino® Movement module:
 
| **Feature**               | **Specification**                                                                                 |
|---------------------------|---------------------------------------------------------------------------------------------------|
| **Sensor**                | LSM6DSOXTR six-axis inertial measurement unit                                                     |
| **Measurement Range**     | ±125 dps to ±2000 dps on the gyroscope                                                            |
| **Accuracy**              | ±20 mg on the accelerometer, ±1 dps on the gyroscope                                              |
| **Resolution**            | 0.061 mg/LSB to 0.488 mg/LSB on the accelerometer, 4.375 mdps/LSB to 70 mdps/LSB on the gyroscope |
| **Supply Voltage**        | 3.3 V via the Qwiic interface, 1.71 V to 3.6 V sensor range                                       |
| **Current Consumption**   | 170 µA accelerometer, 0.55 mA gyroscope                                                           |
| **Interface**             | I²C via Qwiic connector, default address 0x6A, selectable to 0x6B                                 |
| **Operating Temperature** | -40 °C to +85 °C                                                                                  |
| **Dimensions**            | 41 mm x 25.36 mm                                                                                  |
 
> [!NOTE]
> **Note:** For detailed information about the Arduino Modulino® Movement module, please refer to its corresponding documentation available on Arduino Docs: [Arduino Modulino® Movement Official Documentation](https://docs.arduino.cc/hardware/modulino-movement/) **[5]**
 
#### Arduino Modulino® Light (SKU: ABX00111)
 
The Arduino Modulino® Light is a compact optical-sensing module featuring the LTR-381RGB-01 ambient light, RGB and infrared sensor. It is designed for color recognition, ambient light measurement and infrared detection applications. The module connects via the Qwiic interface for simple integration with the Arduino UNO Q and can be daisy-chained with other Arduino Modulino® nodes.
 
![The Arduino Modulino® Light module](assets/ABX00111.png)
 
Below is a summary of the most important technical specifications of the Arduino Modulino® Light module:
 
| **Feature**               | **Specification**                                          |
|---------------------------|------------------------------------------------------------|
| **Sensor**                | LTR-381RGB-01 ambient light, RGB and infrared sensor       |
| **Ambient Light Range**   | 0.01 lux to 120,000 lux                                    |
| **Spectral Response**     | Red 600 to 700 nm, green 500 to 600 nm, blue 400 to 500 nm |
| **Resolution**            | 20-bit ADC                                                 |
| **Supply Voltage**        | 3.3 V via the Qwiic interface                              |
| **Current Consumption**   | 200 µA during active measurement                           |
| **Interface**             | I²C via Qwiic connector, fixed address 0x53                |
| **Operating Temperature** | -30 °C to +70 °C                                           |
| **Dimensions**            | 41 mm x 25.36 mm                                           |
 
> [!NOTE]
> **Note:** For detailed information about the Arduino Modulino® Light module, please refer to its corresponding documentation available on Arduino Docs: [Arduino Modulino® Light Official Documentation](https://docs.arduino.cc/hardware/modulino-light/) **[6]**

#### Arduino USB-C® Cable (24-Pin) (SKU: TPX00243)

The Arduino USB-C® Cable (24-pin) is a 1 m braided USB-C® to USB-C® cable, used in this kit to connect the Arduino UNO Q to a host computer or to a power source.

![The Arduino USB-C® Cable (24-pin)](assets/TPX00243.png)

Below is a summary of the most important technical specifications of the Arduino USB-C® Cable (24-pin):

| **Feature**            | **Specification**                    |
|------------------------|--------------------------------------|
| **Connectors**         | USB Type-C® male to USB Type-C® male |
| **Data Transfer**      | USB 3.0, up to 5 Gbps                |
| **Power Delivery**     | Up to 60 W, 20 V at 3 A              |
| **Cable Length**       | 1000 mm                              |
| **Cable Construction** | Braided with PVC outer jacket        |
| **Weight**             | 37 g                                 |

### Kit Included Accessories

- Arduino USB-C® Cable (24-pin, 1 m) (SKU: TPX00243) (x1)
- Qwiic cables (x5), one per Arduino Modulino® node

### Kit Related Products

- Monitor, power supply and other desktop setup equipment
- Localized keyboard
- USB peripherals
- Additional Qwiic modules
- UNO compatible carrier boards and shields
- AI licenses, tokens or web service subscriptions

## Learning Content

### AI Curriculum

The Arduino UNO Q Discovery Kit +AI includes access to a structured AI curriculum hosted on the Arduino courses platform **[13]**, designed to help you master edge AI. The curriculum is organized as a core track covering AI fundamentals, followed by vertical tracks that apply those fundamentals to specific domains. The core track targets a minimum of 30 hours of lessons, with practical lab hours counted separately to support integration across different markets.

The core track covers digital citizenship and the relationship between humans and AI, sensing and data collection, representation of data, block programming, Linux fundamentals, MicroPython programming, library abstraction using the Modulino nodes, and the ethical impacts of AI systems.

The vertical tracks are the following:

- Green technology
- Industrial automation
- Media, covering text, voice and sound

Each vertical track combines theory with a set of projects, allowing learners to apply the core material to a specific domain of AI while supporting the verticalization of secondary school and vocational curricula.

Additional content and vertical tracks can be developed around the same hardware, extending the use of the kit to subjects not directly related to AI and to year-over-year teaching curricula.

### Learning Path
 
The curriculum is delivered as two tracks. Modules A1 to A4 form the first track and modules B1 to B4 form the second. Each module below lists the curriculum framework codes it maps to.
 
#### A1: Digital Citizenship and Humans and AI
 
- **CSTA**: 1A-CS-01, 1A-AP-08, 1A-IC-16, 1A-IC-18
- **NGSS**: K-ESS3-1, K-ESS3-3, K-2-ETS1-1
- **ISTE**: 1 Digital Citizen, 3 Knowledge Constructor, 5 Computational Thinker
- **UK Key Stage**: KS1 Computing (Digital Literacy, Online Safety), PSHE

#### A2: Sensing the World
 
- **CSTA**: 1A-CS-02, 1A-DA-05, 1A-DA-06
- **NGSS**: K-PS3-1, K-ESS2-1, K-2-ETS1-2
- **ISTE**: 4 Innovative Designer, 5 Computational Thinker
- **UK Key Stage**: KS1 Maths (measurement), KS1 Science (seasonal changes), Computing

#### A3: Creating Representations
 
- **CSTA**: 1A-AP-11, 1A-AP-12, 1A-DA-06
- **NGSS**: K-2-ETS1 (all), K-ESS2-2
- **ISTE**: 6 Creative Communicator, 4 Innovative Designer
- **UK Key Stage**: KS1 Computing (data representation), Geography (maps)

#### A4: Scratch Decisions, Introduction to Block Programming
 
- **CSTA**: 1A-AP-10, 1A-AP-14, 1A-AP-15, 1A-AP-09
- **NGSS**: K-2-ETS1-3
- **ISTE**: 5 Computational Thinker, 4 Innovative Designer
- **UK Key Stage**: KS1 to KS2 Computing (Programming A/B)

#### B1: Linux Basics and Data Habits
 
- **CSTA**: 1B-CS-01, 1B-CS-03, 1B-DA-06, 1B-DA-07, 1B-IC-21
- **NGSS**: 3-5-ETS1 (design and test), 3-ESS3-1 (risk and impact)
- **ISTE**: 1 Digital Citizen, 5 Computational Thinker, 7 Global Collaborator
- **UK Key Stage**: KS2 Computing (Digital Literacy, IT, data), PSHE

#### B2: MicroPython Programming
 
- **CSTA**: 1B-AP-09, 1B-AP-10, 1B-AP-11, 1B-AP-15
- **NGSS**: 3-5-ETS1-1/2/3 (design and test), 4-PS3-4
- **ISTE**: 5 Computational Thinker, 4 Innovative Designer
- **UK Key Stage**: KS2 Computing (programming, physical computing)

#### B3: Library Abstraction and Functions (Modulino)
 
- **CSTA**: 1B-AP-12, 1B-AP-13, 1B-AP-16, 1B-AP-17
- **NGSS**: 3-5-ETS1-2/3, 4-PS4-3
- **ISTE**: 4 Innovative Designer, 5 Computational Thinker
- **UK Key Stage**: KS2 Computing (use of libraries, modularity)

#### B4: Ethics and AI Impacts
 
- **CSTA**: 1B-IC-18/19/20/21
- **NGSS**: 3-ESS3-1 (hazards and mitigation), 4-ESS3-1/2
- **ISTE**: 1 Digital Citizen, 2 Digital Citizen (ethics), 7 Global Collaborator
- **UK Key Stage**: KS2 Computing (Digital Literacy, online safety), Citizenship, PSHE

### Standards Alignment

Lessons are mapped to international curriculum frameworks to support adoption in formal education settings. The frameworks currently mapped are the following:

- CSTA and AI4K12
- NGSS
- TeachAI and AILit (OECD and European Commission)
- UK Department for Education curriculum reform
- MIM Italy, Linee Guida
- LOMLOE, Spain
- CBSE India AI curriculum

### Certification

Learners can earn a certification through an online multiple-choice exam, with a downloadable certificate.

### AI Models

The kit supports edge AI applications that run entirely on the UNO Q, including face detection, person classification, sound recognition, anomaly detection, image classification and keyword spotting.

## Ratings

### Recommended Operating Conditions

The table below provides a comprehensive guideline for the optimal use of the Arduino UNO Q Discovery Kit +AI, outlining typical operating conditions and design limits. The operating conditions of the Arduino UNO Q Discovery Kit +AI are largely determined by its components' specifications.

| **Parameter**          | **Symbol**  | **Min** | **Typ** | **Max** | **Unit** |
|------------------------|-------------|---------|---------|---------|----------|
| USB-C® Input Voltage¹  | `VBUS_USBC` | 4.5     | 5.0     | 5.5     | VDC      |
| VIN Input Voltage²     | `DC_IN`     | 7.0     | -       | 24.0    | VDC      |
| Operating Temperature³ | `T_OP`      | 0       | -       | 50      | °C       |
| Storage Temperature⁴   | -           | -20     | -       | 60      | °C       |

¹ Input voltage via the USB-C® connector on the Arduino UNO Q board.

² Input voltage via the `VIN` pin on the Arduino UNO Q board, available on the JANALOG and JMEDIA headers.

³ The operating temperature represents the range for the entire kit and not just an individual component. The range is bounded by the Arduino USB-C® Hub (8 in 1), which operates from 0 °C to 50 °C.

⁴ The storage temperature is likewise bounded by the Arduino USB-C® Hub (8 in 1).

The table below summarizes the operating and storage temperature ranges of each component included in the kit:

| **Component**               | **Operating Min** | **Operating Max** | **Storage Min** | **Storage Max** | **Unit** |
|-----------------------------|-------------------|-------------------|-----------------|-----------------|----------|
| Arduino UNO Q               | -10               | 60                | -               | -               | °C       |
| Arduino USB Camera          | 0                 | 70                | -20             | 75              | °C       |
| Arduino USB-C® Hub (8 in 1) | 0                 | 50                | -20             | 60              | °C       |
| Arduino Modulino® Buttons   | -40               | 85                | -               | -               | °C       |
| Arduino Modulino® Buzzer    | -40               | 85                | -               | -               | °C       |
| Arduino Modulino® Thermo    | -40               | 125               | -               | -               | °C       |
| Arduino Modulino® Movement  | -40               | 85                | -               | -               | °C       |
| Arduino Modulino® Light     | -30               | 70                | -               | -               | °C       |

The kit-level temperature range is set by the Arduino USB-C® Hub (8 in 1), which has the narrowest operating and storage ranges of the included components.

The table below summarizes the typical current consumption of the peripherals included in the kit, for reference when sizing the power supply:

| **Component**              | **Typical Current** | **Maximum Current** | **Measurement Condition**           | **Unit** |
|----------------------------|---------------------|---------------------|-------------------------------------|----------|
| Arduino USB Camera         | 250                 | 290                 | LED ring light off                  | mA       |
| Arduino USB Camera         | 410                 | 450                 | LED ring light on                   | mA       |
| Arduino Modulino® Buttons  | 3.4                 | -                   | Microcontroller idle, LEDs off      | mA       |
| Arduino Modulino® Buttons  | 10.9                | -                   | Microcontroller idle, three LEDs on | mA       |
| Arduino Modulino® Buzzer   | 6.4                 | -                   | Buzzer active                       | mA       |
| Arduino Modulino® Thermo   | 0.0244              | -                   | 14-bit resolution at 3.3 V          | mA       |
| Arduino Modulino® Movement | 0.17                | -                   | Accelerometer                       | mA       |
| Arduino Modulino® Movement | 0.55                | -                   | Gyroscope                           | mA       |
| Arduino Modulino® Light    | 0.2                 | -                   | Active measurement                  | mA       |

> [!NOTE]
> **Note:** The Arduino Modulino® nodes are powered from the Arduino UNO Q through the Qwiic chain and do not require a separate supply.

> [!WARNING]
> **Important Note:** Over USB Power Delivery the Arduino UNO Q requests a 5 V at 3 A contract only and does not request higher-voltage profiles. Use a supply and cable rated for 5 V at 3 A to avoid undervoltage during short activity peaks such as wireless bursts or display initialization.

## Kit Power Supply

The Arduino UNO Q Discovery Kit +AI is powered through the Arduino UNO Q, which can be supplied through the following methods:

| **Source**   | **Voltage Range** | **Recommended Current** | **Connector**          |
|--------------|-------------------|-------------------------|------------------------|
| USB-C® VBUS  | 5 V               | ≥ 3 A                   | USB-C® connector       |
| VIN (DC IN)  | 7 V to 24 V       | Sized to the 5 V budget | JMEDIA, JANALOG        |
| `5V_SYS` pin | 5 V               | ≥ 3 A                   | JANALOG, JMISC or JSPI |

Through USB Power Delivery negotiation the board requests a 5 V at 3 A contract only and does not request higher-voltage Power Delivery profiles. A regulated external 5 V DC source can also supply the board through the `5V_SYS` pin on the JANALOG, JMISC or JSPI headers.

The USB-C® VBUS input and the 5 V output of the 7 to 24 V buck converter are diode-OR'd into the system 5 V bus, `5V_SYS`. The VIN path feeds a step-down converter to 5 V whose output reaches the same `5V_SYS` node through a Schottky rectifier. Diode-OR'ing connects multiple power sources through diodes, selecting the higher-voltage source while preventing reverse current flow.

> [!WARNING]
> **Important Note:** Use a stable 5 V at 3 A source. If the supply current-limits during activity peaks, such as wireless bursts or display bring-up, the resulting voltage hang may cause resets. Use a cable rated for the same current so connector droop does not occur.

A power supply is not included in the kit.

### Powering the Peripherals

The Arduino Modulino® nodes are powered from the UNO Q through the Qwiic chain, so no separate supply is required for them. Data and power travel through the same daisy-chain connection regardless of whether a node is a sensor or an actuator.

The Arduino USB Camera is powered entirely through its USB connection at +5 VDC.

The Arduino USB-C® Hub (8 in 1) requires external power delivery through its own USB-C® PD port, supplying at least 5 V at 3 A. A 65 W Power Delivery charger is recommended when a display, keyboard, mouse and the camera are connected at the same time.

When the Arduino UNO Q operates as a USB host or OTG host, it sources 5 V on `VBUS` to power the connected peripheral. This back-drive path is gated so that `VBUS` is not driven unless the board's rails are valid.

> [!CAUTION]
> **Safety Note:** The Arduino USB Camera is powered exclusively through its USB connection. Do not attempt to supply external power to the camera. When connecting the camera through the hub, make sure the hub can supply enough current for the camera and for any other connected peripheral.

> [!CAUTION]
> **Safety Note:** Always disconnect power before making hardware changes to the kit.

## Device Operation

### Getting Started - Arduino App Lab

Arduino App Lab **[10]** is the primary environment for the kit. It provides a unified workspace where applications are assembled from ready-to-use Arduino Bricks or written directly in Python and C++, combining Arduino sketches, Linux applications and AI models in one project. App Lab runs directly on the UNO Q or from a connected computer.

The supported host operating systems are the following:

| **Operating System** | **Requirement**                               |
|----------------------|-----------------------------------------------|
| **Windows**          | Windows 10 or later (64-bit)                  |
| **macOS**            | macOS 11 or later (64-bit)                    |
| **Linux**            | Ubuntu 22.04 or later, Debian Trixie (64-bit) |

### Getting Started - Arduino IDE

To program the Arduino UNO Q microcontroller offline, install the Arduino Desktop IDE **[11]**. Connect the Arduino UNO Q to your computer using the included USB-C® cable.

### Accounts and Services

The learning flow requires an Arduino account and an Edge Impulse account **[14]**.

### Sample Applications

Applications for the Arduino UNO Q Discovery Kit +AI are built in Arduino App Lab by stacking together ready-to-use Arduino Bricks, or by writing Python and C++ directly. Examples for the Arduino Modulino® nodes are available through the official Modulino library.

### Online Resources

Explore the endless possibilities of the Arduino UNO Q Discovery Kit +AI by checking projects on Arduino Project Hub **[15]**, the Arduino Library Reference **[16]** and the courses platform **[13]**.

## Mechanical Information

The Arduino UNO Q Discovery Kit +AI offers mechanical flexibility, supporting multiple configurations based on the combination of components used. This section provides the main dimensions of the individual components for reference.

### Component Dimensions

The table below summarizes the dimensions of each component included in the kit:

| **Component**                  | **Width** | **Length** | **Height** | **Weight** |
|--------------------------------|-----------|------------|------------|------------|
| Arduino UNO Q                  | 53.34 mm  | 68.58 mm   | -          | -          |
| Arduino USB Camera¹            | 40 mm     | 70 mm      | 90 mm      | 105 g      |
| Arduino USB-C® Hub (8 in 1)²   | 27.8 mm   | 119 mm     | 16 mm      | 60 g       |
| Arduino Modulino® Buttons³     | 25.36 mm  | 41 mm      | 1.6 mm     | -          |
| Arduino Modulino® Buzzer³      | 25.36 mm  | 41 mm      | 1.6 mm     | -          |
| Arduino Modulino® Thermo³      | 25.36 mm  | 41 mm      | 1.6 mm     | -          |
| Arduino Modulino® Movement³    | 25.36 mm  | 41 mm      | 1.6 mm     | -          |
| Arduino Modulino® Light³       | 25.36 mm  | 41 mm      | 1.6 mm     | -          |
| Arduino USB-C® Cable (24-pin)⁴ | -         | 1000 mm    | -          | 37 g       |

¹ Dimensions refer to the camera body only, excluding the USB-A cable. The included USB-A cable is 1 m long.

² Dimensions refer to the hub body only. The attached cable is 175 mm long.

³ The Arduino Modulino® nodes share a common form factor with a board thickness of 1.6 mm (±0.2 mm) and four mounting holes of ⌀ 3.2 mm, spaced 16 mm vertically and 32 mm horizontally.

⁴ Cable diameter is ⌀ 4.5 mm (±0.15 mm).

## Product Compliance

The Arduino UNO Q Discovery Kit +AI consists of multiple individual Arduino products, each of which complies with specific regulations and certifications. For detailed product compliance information, please refer to the corresponding datasheets of each component included in the kit:

- [Arduino UNO Q Documentation](https://docs.arduino.cc/hardware/uno-q/) **[1]**
- [Arduino Modulino® Buttons Documentation](https://docs.arduino.cc/hardware/modulino-buttons/) **[2]**
- [Arduino Modulino® Buzzer Documentation](https://docs.arduino.cc/hardware/modulino-buzzer/) **[3]**
- [Arduino Modulino® Thermo Documentation](https://docs.arduino.cc/hardware/modulino-thermo/) **[4]**
- [Arduino Modulino® Movement Documentation](https://docs.arduino.cc/hardware/modulino-movement/) **[5]**
- [Arduino Modulino® Light Documentation](https://docs.arduino.cc/hardware/modulino-light/) **[6]**
- [Arduino USB Camera Documentation](https://docs.arduino.cc/hardware/usb-camera/) **[7]**
- [Arduino USB-C® Hub (8 in 1) Documentation](https://docs.arduino.cc/hardware/usb-c-hub/) **[8]**
- [Arduino USB-C® Cable (24-pin) Documentation](https://docs.arduino.cc/hardware/usb-c-cable/) **[9]**

## FCC Caution

The components of the Arduino UNO Q Discovery Kit +AI are subject to individual FCC regulations. Please refer to the FCC documentation linked in each Arduino component's datasheet for specific compliance details:

- [Arduino UNO Q Documentation](https://docs.arduino.cc/hardware/uno-q/) **[1]**

## ISED Caution

The components of the Arduino UNO Q Discovery Kit +AI are subject to individual Canada ISED regulations. Please refer to the ISED documentation linked in each Arduino component's datasheet for specific compliance details:

- [Arduino UNO Q Documentation](https://docs.arduino.cc/hardware/uno-q/) **[1]**

## Company Information

| **Company Name** | **Arduino S.r.l.**                           |
|------------------|----------------------------------------------|
| Company Address  | Via Andrea Appiani, 25 - 20900 Monza (Italy) |

## Reference Documentation

| **No.** | **Reference**                                 | **Link**                                              |
|---------|-----------------------------------------------|-------------------------------------------------------|
| 1       | Arduino UNO Q Documentation                   | https://docs.arduino.cc/hardware/uno-q/               |
| 2       | Arduino Modulino® Buttons Documentation       | https://docs.arduino.cc/hardware/modulino-buttons/    |
| 3       | Arduino Modulino® Buzzer Documentation        | https://docs.arduino.cc/hardware/modulino-buzzer/     |
| 4       | Arduino Modulino® Thermo Documentation        | https://docs.arduino.cc/hardware/modulino-thermo/     |
| 5       | Arduino Modulino® Movement Documentation      | https://docs.arduino.cc/hardware/modulino-movement/   |
| 6       | Arduino Modulino® Light Documentation         | https://docs.arduino.cc/hardware/modulino-light/      |
| 7       | Arduino USB Camera Documentation              | https://docs.arduino.cc/hardware/usb-camera/          |
| 8       | Arduino USB-C® Hub (8 in 1) Documentation     | https://docs.arduino.cc/hardware/usb-c-hub/           |
| 9       | Arduino USB-C® Cable (24-pin) Documentation   | https://docs.arduino.cc/hardware/usb-c-cable/         |
| 10      | Arduino App Lab                               | https://docs.arduino.cc/software/app-lab/             |
| 11      | Arduino IDE (Desktop)                         | https://www.arduino.cc/en/software                    |
| 12      | Arduino UNO Q Discovery Kit +AI Documentation | https://docs.arduino.cc/hardware/uno-q-discovery-kit/ |
| 13      | Arduino Courses Platform                      | https://courses.arduino.cc/                           |
| 14      | Edge Impulse                                  | https://edgeimpulse.com/                              |
| 15      | Arduino Project Hub                           | https://projecthub.arduino.cc/                        |
| 16      | Arduino Library Reference                     | https://docs.arduino.cc/language-reference/           |

## Document Revision History

| **Date**   | **Revision** | **Changes**   |
|------------|--------------|---------------|
| 08/09/2026 | 1            | First release |