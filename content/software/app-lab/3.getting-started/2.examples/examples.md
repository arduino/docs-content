---
title: Using Examples
overwriteSidebar: Examples
description: Learn how to access, run, and duplicate built-in examples in Arduino App Lab to kickstart your App development.
tags:
  - Getting Started
  - Examples
  - Arduino App Lab
  - UNO Q
---

Explore built-in starter projects to understand the capabilities of modular Apps on your board. In Arduino App Lab, starter projects are divided into two categories:

- **Inspirations**: Rich, multi-component showcase projects that are ready to run and provide a complete experience.
- **Examples**: Basic foundational starter templates focused on a single feature or capability.

Learn how to run these projects and duplicate them to kickstart your own custom applications.

## Run an Inspiration or Example

Running a starter project allows you to quickly test hardware and software capabilities without writing code from scratch.

Take the following steps to run a project:

1. Select either the **Inspirations** or **Examples** tab in the left sidebar.
2. Select the project you want to run on your board.
3. Click the **Run** button in the top right corner.
   ![Screenshot of Arduino App Lab, highlighting the "Run" button near the top-right corner.](../../assets/playwright/inspirations/blink-led-run.png)
4. Wait for the loading process to finish.
5. Interact with the App once the start-up is complete.

Built-in projects cannot be edited directly. If you want to modify the code or use an existing project as a starting point, you must [duplicate it](#duplicate-an-inspiration-or-example).

## Duplicate an Inspiration or Example

Take the following steps to duplicate a project:

1. Navigate to the **Inspirations** or **Examples** tab and select a project.
2. Click the **Copy and edit App** button in the top right corner next to the **Run** button.
   ![Screenshot of Arduino App Lab, highlighting the "Copy and edit App" button near the top-right corner.](../../assets/playwright/inspirations/blink-led-copy.png)
3. Enter a name for the App.
4. Click **Create new**.

After completing these steps, Arduino App Lab redirects you into a new, fully editable App project.

## Explore Inspirations and Examples

Inspirations and examples can only be viewed in Arduino App Lab when connected to a board. App Lab shows the common Inspirations plus the ones made for your board. The documentation and source files of all of them can be accessed in the public [app-bricks-examples](https://github.com/arduino/app-bricks-examples) repository.

<!-- app-bricks-examples table start -->
### Common Inspirations

| Name | Description | Source |
| --- | --- | --- |
| Air Quality Monitoring App | An Air Quality Monitoring System that uses air quality AQI API data to show the air quality state on the LED matrix. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/air-quality-monitoring) |
| Bedtime Story Teller | This example shows how to create a bedtime story teller with an Arduino board. It uses a cloud-based language model to generate a story based on user input and shows the story on a web interface. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/bedtime-story-teller) |
| Blink LED from Python | This example shows how to make the LED blink alternately from Python. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/blink) |
| Blink LED with UI | Blink an LED via microcontroller using RPC calls | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/blink-with-ui) |
| Blinking LED from Arduino Cloud | Control the LED from the Arduino IoT Cloud using RPC calls | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/cloud-blink) |
| Cloud AI Assistant | Simple chatbot with Cloud LLM | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/chatbot-cloud-llm) |
| Concrete Crack Detector | Detect anomalies (cracks, defects on concrete walls) in images | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/anomaly-detection) |
| Detect Objects on Camera | This example showcases object detection within a live feed from a camera. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/video-generic-object-detection) |
| Detect objects on images | Object detection in the browser | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/object-detection) |
| Detect Objects on Smartphone Camera | This example showcases object detection within a live feed from a smartphone's camera. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/mobile-video-generic-object-detection) |
| Glass Breaking Sensor | Use a pre-trained model to classify audio files in the browser. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/audio-classification) |
| Hey Arduino! | When "Hey Arduino!" keyword is detected by the microphone, the led matrix will react | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/keyword-spotting) |
| Home Climate Monitoring | A simple data logger that gets temperature and humidity from the board via Modulino Thermo and stores them in a database. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/home-climate-monitoring-and-storage) |
| Image Classification | Image classification in the browser using a web-based interface. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/image-classification) |
| Led Matrix Painter | This example shows how to create a tool to design frames for an LED matrix using Arduino boards. It provides a web interface where users can design frames and animations and export them as C/C++ code. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/led-matrix-painter) |
| Mascot Jump Game | An endless runner game where you jump over electronic components with an LED character | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/mascot-jump-game) |
| Music Composer | A music composer app that lets you create melodies by composing notes and play them using sound generator brick. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/music-composer) |
| Object Hunting | Detect a list of object to win the game | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/object-hunting) |
| Person Classifier on Camera | This example showcases person classification on camera, using a camera stream | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/video-person-classification) |
| QR and Barcode Scanner | This example showcases how to use the Camera Code Detector Brick to detect barcodes and QR codes and display the results in a web application as well as saving the results to an SQL database. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/code-detector) |
| Real-time Accelerometer Data | Real-time Accelerometer data visualization and movement detection using Modulino Movement sensor | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/real-time-accelerometer) |
| Smartphone Sensor Stream | This example visualizes live sensor data streamed from a smartphone in an interactive web dashboard. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/mobile-remote-sensor) |
| System Resources Logger | A simple data logger that gets system resources usage from the board and stores them in a database. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/system-resources-logger) |
| Telegram Bot | Control your board through a Telegram bot | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/telegram-bot) |
| Theremin Simulator | A simple theremin simulator that generates audio based on user input. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/theremin) |
| Vibration Anomaly Detection | Monitor fan vibrations and detect anomalies | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/vibration-anomaly-detection) |
| Weather Forecast on LED Matrix | A weather forecast system that get the current weather and display it on LED matrix. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/common/weather-forecast) |

### Inspirations for UNO Q

| Name | Description | Source |
| --- | --- | --- |
| Color your LEDs | Control the color of your LEDs from a web interface. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_unoq/color-your-leds) |
| Edge AI Assistant | Chatbot powered by a local LLM | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_unoq/edge-ai-assistant) |
| Face Detector on Camera | This example showcases face detection within a live feed from a USB camera. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_unoq/video-face-detection) |
| UNO Q Pin Toggle | Control each Arduino UNO Q pin through a visual UI | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_unoq/unoq-pin-toggle) |

### Inspirations for VENTUNO Q

| Name | Description | Source |
| --- | --- | --- |
| Edge AI Assistant | Chatbot powered by a local LLM | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_ventunoq/edge-ai-assistant) |
| Edge Dictation Assistant | A simple dictation assistant that converts your speech to text and displays it on a UI. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_ventunoq/edge-dictation-assistant) |
| Edge Speech Assistant | A text-to-speech assistant that converts text input into spoken audio. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_ventunoq/edge-speech-assistant) |
| Face Detector on Camera | This example showcases face detection within a live feed from a camera. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_ventunoq/video-face-detection) |
| Feed the Mascot | Bring objects into the feed zone to make the mascot grow | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_ventunoq/feed-the-mascot) |
| Gesture Booth | Detects gesture and provide feedback to the user. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_ventunoq/gesture-booth) |
| People Counter | Count the people who walk past the camera. Each person in view is counted once, and the counter also shows how many there are right now. | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_ventunoq/people-counter) |
| Pose Detection | Match all the poses in front of the camera to win the game | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_ventunoq/pose-detection) |
| Smart Mirror | Control a smart mirror with a web interface | [GitHub](https://github.com/arduino/app-bricks-examples/tree/main/inspirational/platform_ventunoq/smart-mirror) |

<!-- app-bricks-examples table end -->

### Core and Foundational Examples

The **Examples** section of App Lab includes smaller, single-topic code samples, grouped by topic: LED blinking, LED matrix, Bridge basics, logging, App basics, camera, microphone, web UI, and computer vision. Find them in the [Core and Foundational examples](https://github.com/arduino/app-bricks-examples/tree/main/core-and-foundational) folder.

### Brick Examples

Most Arduino Bricks come with small example Apps that show how to use their API, such as getting the board's location with the **TPS** Brick, connecting to an MCP server with the **MCP Client** Brick, or tracking body poses with the **Pose Estimation** Brick. In App Lab, they are listed in the **Examples** section after the Core and Foundational examples, grouped by Brick category. Browse their source in the [Brick examples](https://github.com/arduino/app-bricks-examples/tree/main/bricks/arduino) folder.

<Alert type="success">

**Tip:** For short code snippets you can copy into your own App, open the **Usage examples** tab of a Brick in the editor.

</Alert>
