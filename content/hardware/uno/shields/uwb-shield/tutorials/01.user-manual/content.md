---
title: 'UNO UWB Shield User Manual'
difficulty: intermediate
compatible-products: [uwb-shield]
description: 'Learn about the hardware and software features of the Arduino® UNO™ UWB Shield.'
tags:
  - UWB
  - Positioning
  - Real-time location
  - Sensors
  - User manual
author: 'José Bagur'
hardware:
  - hardware/uno/shields/uwb-shield
software:
  - ide-v2
---

This user manual provides an overview of the Arduino® UNO™ UWB Shield, covering its hardware and software elements. It explains how to set up, configure, and use the shield's main features.

![ ](assets/hero-banner.png)

## Hardware and Software Requirements

### Hardware Requirements

The following hardware is required to follow the examples in this user manual:

- [Arduino® UNO™ UWB Shield (SKU: ASX00087)](https://store.arduino.cc/products/uno-uwb-shield) (x1)
- [Arduino® UNO™ Q (SKU: ABX00162 or ABX00173)](https://store.arduino.cc/products/uno-q) (x1)
- [Arduino® Stella (SKU: ABX00131)](https://store.arduino.cc/products/stella) (x1)
- [Arduino® USB-C cable (SKU: TPX00094)](https://store.arduino.cc/products/usb-cable2in1-type-c) (x2)
- UWB-enabled smartphone (x1) (only for the smartphone ranging examples)

<Alert type="info">

**Note**: The UNO UWB Shield is not intended as a standalone device but as a shield that works with the UNO Q board. The real-time location system example requires additional boards, which are listed in their own section.

</Alert>

### Software Requirements

The following software is required to follow the examples in this user manual:

- [Arduino IDE 2.0+](https://www.arduino.cc/en/software)
- [Arduino App Lab](https://docs.arduino.cc/software/applab/) (for the examples that combine a sketch with a Python® application)
- [`UnoQUWBShield` library](https://github.com/TruesenseUWB/UnoQUWBShield) (designed for the UNO UWB Shield)
- [`Arduino_RouterBridge` library](https://github.com/arduino-libraries/Arduino_RouterBridge) (version 0.4.4 or later)
- [`ArduinoBLE` library](https://github.com/arduino-libraries/ArduinoBLE)
- [`StellaUWB` library](https://github.com/Truesense-it/StellaUWB) (designed for the Arduino Stella)
- `Arduino Q Boards` platform, version 1.1.0 or later
- [Arduino Mbed OS Stella Boards platform](https://github.com/arduino/ArduinoCore-mbed) (required for the Arduino Stella)

## UNO UWB Shield Overview

The UNO UWB Shield adds Ultra-Wideband (UWB) distance measurement and real-time location capabilities to the UNO Q board. It is built around a TS UWB Module based on NXP® Trimension™ SR150 UWB transceiver, with three embedded PCB antennas, and plugs directly into the UNO headers.

![The UNO UWB Shield](assets/front-page.png)

In addition to the UWB module, the shield includes a step-down converter that generates the +1.8 VDC supply the module requires and a level translator that adapts the module's signals to the logic level of the UNO Q. With the shield, the UNO Q can measure distances with two-way ranging (TWR) and operate as an anchor in uplink time difference of arrival (UL-TDoA) systems, while its Linux environment handles networking and data processing.

### Understanding UWB Technology

Ultra-Wideband (UWB) is a radio technology that uses very low energy levels for short-range communication over a large portion of the radio spectrum. Unlike narrowband radio systems such as Bluetooth® or Wi-Fi®, which use narrow channels, UWB transmits across a wide frequency band (typically 500 MHz or more), enabling more precise distance measurement and location tracking.

#### UWB vs. Traditional Narrowband Technologies

The main difference between UWB and traditional wireless technologies lies in their transmission methods, as summarized in the table below.

|   **Feature**  |   **Traditional Narrowband Radio**   |  **Ultra-Wideband Impulse Radio**  |
|:--------------:|:------------------------------------:|:----------------------------------:|
| Transmit Power |         Higher transmit power        |        Lower transmit power        |
| Initialization |      Slow startup/initialization     |     Fast startup/initialization    |
|     Latency    |             High latency             |          Very low latency          |
|     Ranging    | Poor ranging (signal strength based) | Excellent ranging (time of flight) |
|    Multipath   |       Poor multipath robustness      |   Very good multipath robustness   |

Narrowband systems use frequency or amplitude modulation to send data, which requires a reference carrier frequency between the transmitter and the receiver. UWB uses impulse radio technology instead: short pulses of energy (typically less than 5 nanoseconds) spread across a wide frequency band. Because the receiver does not need to lock onto a carrier, links start quickly and the arrival time of each pulse can be measured with high precision.

#### Spectrum and Frequencies

UWB operates in frequency bands regulated by telecommunications authorities worldwide. The UNO UWB Shield uses channels CH5 and CH9 in the 6.24 to 8.24 GHz range, with a 500 MHz channel bandwidth, and complies with the IEEE 802.15.4z HRP UWB standard.

#### How UWB Technology Works

UWB devices measure distance by timing how long a radio signal takes to travel between them. Radio waves travel at the speed of light, approximately 30 cm per nanosecond, so UWB devices measure this time with sub-nanosecond precision to reach an accuracy on the order of 10 cm.

In two-way ranging (TWR), two devices exchange messages and measure the round-trip time, which removes the need for synchronized clocks. The exchange consists of the following steps:

1. Device A sends a message to device B and records the transmission time.
2. Device B receives the message and sends a response after a known delay.
3. Device A receives the response and records the reception time.
4. The round-trip time minus the known delay, divided by two, gives the time of flight, which is converted to the distance between both devices.

In uplink time difference of arrival (UL-TDoA), a mobile device transmits only short messages, and several fixed devices record each message's arrival time. A positioning server then compares these arrival times to calculate the mobile device's position. This method reduces the mobile device's activity and allows many devices to be tracked simultaneously.

#### UWB System Components

The devices in a UWB positioning system typically take one of the following two roles:

- **Anchors**: Fixed devices, such as the UNO Q with the UNO UWB Shield, that provide the system's reference points.
- **Tags**: Mobile devices, such as the Arduino Stella or a UWB-enabled smartphone, whose distance or position the system measures.

### UNO UWB Shield Architecture Overview

The top view of the UNO UWB Shield is shown in the image below:

![The UNO UWB Shield main components (top view)](assets/user-manual-1.png)

Here is an overview of the shield's main components shown in the image:

- **UWB module**: A TS UWB Module based on NXP® Trimension™ SR150 UWB transceiver. It supports UWB channels CH5 and CH9 and complies with the IEEE 802.15.4z HRP UWB standard.
- **UWB antennas**: The module has three embedded PCB antennas, one for transmission and two for reception.
- **Step-down converter**: Generates the +1.8 VDC supply the UWB module requires from the 5V pin of the UNO headers.
- **Level translator**: Adapts the SPI and control signals of the UWB module, which operate at +1.8 VDC, to the voltage level of the host board's `IOREF` pin.
- **UNO headers**: 2.54 mm headers that connect the shield directly to the UNO Q.

The shield communicates with the UNO Q over SPI and three control signals. The table below lists the header pins the shield uses.

| **Header Pin** | **Shield Signal** | **Description**                                             |
|:--------------:|:-----------------:|-------------------------------------------------------------|
|      `5V`      |        5V         | Supply input of the shield (+5 VDC)                         |
|     `IOREF`    |       IOREF       | Voltage reference for the host side of the level translator |
|      `GND`     |        GND        | Ground                                                      |
|      `D13`     |        SCK        | SPI clock                                                   |
|      `D12`     |       CIPO        | SPI data from the UWB module to the host                    |
|      `D11`     |       COPI        | SPI data from the host to the UWB module                    |
|      `D10`     |        CS         | SPI chip select                                             |
|      `D9`      |        RST        | UWB module reset/enable                                     |
|      `D3`      |        RDY        | Ready signal from the UWB module                            |
|      `D2`      |        INT        | Interrupt signal from the UWB module                        |

<Alert type="info">

**Note**: The pins listed above are reserved for the shield and cannot be used for other purposes while it is connected. The remaining header pins, including the analog inputs (`A0` to `A5`), are not used by the shield.

</Alert>

### Board Libraries

The UNO UWB Shield and the Arduino Stella use different libraries and board platforms because they have different microcontrollers and UWB modules.

#### UNO UWB Shield Library

The [`UnoQUWBShield` library](https://github.com/TruesenseUWB/UnoQUWBShield), developed by Truesense, provides an application programming interface (API) to start the UWB stack, configure and manage ranging sessions, and receive ranging data. The library supports the following operating modes:

- Two-way ranging (TWR) as a controller or a controlee, with one or multiple devices
- Multiple simultaneous ranging sessions
- Uplink time difference of arrival (UL-TDoA) as an anchor or synchronization anchor
- Ranging with UWB-enabled iOS and Android smartphones

<Alert type="info">

**Note**: The `UnoQUWBShield` library requires the `Arduino Q Boards` platform, version 1.1.0 or later.

</Alert>

#### Arduino Stella Library

Examples that use the Arduino Stella as the second UWB device require the [`StellaUWB` library](https://github.com/Truesense-it/StellaUWB) and the `Arduino Mbed OS Stella Boards` platform.

#### Installing the Libraries and Board Platforms

The `UnoQUWBShield` and `StellaUWB` libraries are installed manually from their GitHub repositories. To install each library, follow these steps:

**Step 1: Download the library ZIP file**

- Open the library repository on GitHub: [`UnoQUWBShield`](https://github.com/TruesenseUWB/UnoQUWBShield) or [`StellaUWB`](https://github.com/Truesense-it/StellaUWB).
- Click the **Code** button, select **Download ZIP**, and save the file to your computer.

![Library repository on GitHub](assets/library-repository.png)

**Step 2: Install the library in Arduino IDE**

- In the Arduino IDE, navigate to `Sketch > Include Library > Add .ZIP Library...`
- Select the downloaded ZIP file and click **Open**.
- Navigate to `File > Examples` and check that the examples of the library are listed.

![Installing a library from a ZIP file in the Arduino IDE](assets/library-installation.png)

The `UnoQUWBShield` library depends on the `Arduino_RouterBridge` and `ArduinoBLE` libraries, which are not included in the ZIP file. To install them, follow these steps:

- Navigate to `Tools > Manage libraries...` or click the **Library Manager** icon in the left sidebar of the Arduino IDE.
- Search for `Arduino_RouterBridge` and install version 0.4.4 or later.
- Search for `ArduinoBLE` and install the latest version.

Install board platforms from the Boards Manager in the Arduino IDE. To install them, follow these steps:

- Navigate to `Tools > Board > Boards Manager...` or click the **Boards Manager** icon in the left sidebar of the Arduino IDE.
- Search for `Arduino Q Boards` and install version 1.1.0 or later.
- Search for `Arduino Mbed OS Stella Boards` and install the latest version.

#### Arduino App Lab Applications

The `UnoQUWBShield` library also includes ready-to-use applications for Arduino App Lab. They are located in the `extras/app_lab/packages` folder of the [library repository](https://github.com/TruesenseUWB/UnoQUWBShield) as ZIP files, each of which can be imported into Arduino App Lab as a new App. 

![Create new App button on Arduino App Lab](assets/app-lab-1.png)

The table below lists the available applications:

|             **ZIP File**              | **Application**                                                  |
|:-------------------------------------:|------------------------------------------------------------------|
|          `NearbyDemo_App.zip`         | Ranging with UWB-enabled smartphones                             |
|       `UWB_UltdoaAnchor_App.zip`      | UL-TDoA anchor                                                   |
|     `UWB_UltdoaSyncAnchor_App.zip`    | UL-TDoA synchronization anchor                                   |
| `UWB_UltdoaPositioningServer_App.zip` | UL-TDoA positioning server with a web dashboard                  |

<Alert type="info">

**Note**: The applications that use the UNO UWB Shield already include a copy of the `UnoQUWBShield` library. The library does not need to be installed separately in Arduino App Lab.

</Alert>

### Pinout

The full pinout is available and downloadable as a PDF from the link below:

- [UNO UWB Shield pinout](https://docs.arduino.cc/resources/pinouts/ASX00087-full-pinout.pdf)

### Datasheet

The complete datasheet is available and downloadable as a PDF from the link below:

- [UNO UWB Shield datasheet](https://docs.arduino.cc/resources/datasheets/ASX00087-datasheet.pdf)

### Schematics

The complete schematics are available and downloadable as a PDF from the link below:

- [UNO UWB Shield schematics](https://docs.arduino.cc/resources/schematics/ASX00087-schematics.pdf)

### STEP Files

The complete STEP files are available and downloadable from the link below:

- [UNO UWB Shield STEP files](../../downloads/ASX00087-step.zip)

## First Use

### Unboxing the Product

When you open the UNO UWB Shield box, you will find the shield with its UNO headers already assembled on the bottom side. The UWB module is located on one edge of the shield and extends beyond the board outline.

![Unboxing the UNO UWB Shield](assets/unboxing-1.png)

<Alert type="info">

**Note**: The UNO UWB Shield is not designed to work as a standalone device. It must be connected to a UNO Q board, which powers the shield and runs the sketches and applications that control it.

</Alert>

### Connecting the Shield

Align the headers of the UNO UWB Shield with the UNO headers of the UNO Q, as shown in the image below:

![Connecting the UNO UWB Shield to the UNO Q board](assets/unboxing-2.png)

Then, gently press the shield onto the UNO Q until it is firmly seated, as shown in the image below:

![The UNO UWB Shield with the UNO Q board](assets/unboxing-3.png)

<Alert type="warning">

**Important note**: Make sure the UNO Q is powered off before connecting or disconnecting the shield to prevent damage to either board.

</Alert>

### Powering the Shield

The UNO UWB Shield is powered exclusively through the `5V` pin of the UNO headers (+5 VDC), supplied by the UNO Q. An onboard step-down converter generates the +1.8 VDC supply the UWB module requires, and the `IOREF` pin supplies the host side of the level translator.

![Powering the UNO UWB Shield with the UNO Q board](assets/power-supply.png)

<Alert type="warning">

**Important note**: The UNO UWB Shield has no independent power input. The UWB module is powered whenever the UNO Q supplies +5 VDC, and the host board cannot switch off its supply.

</Alert>

### Two-Way Ranging Example

Let's use the UNO UWB Shield with the UNO Q to measure the distance to an Arduino Stella with two-way ranging (TWR) and plot it in real time. This example serves as the `Hello World` of the shield: it verifies the connection between the shield and the UNO Q, the connection between the UNO Q and the Arduino IDE, and that the `UnoQUWBShield` library, the board, and the shield work as expected.

![First use example](assets/first-use-1.png)

#### How It Works

The example uses two devices with different roles in the ranging session, as described in the following steps:

1. **Session setup**: Both devices start a ranging session with the same session ID (`0x11223344`) and with each other's address as the destination.
2. **Ranging rounds**: The Arduino Stella, as the controller (initiator), starts every ranging round. The UNO Q with the UNO UWB Shield, as the controlee (responder), answers.
3. **Distance report**: Each completed ranging round produces a ranging notification on both devices. The UNO Q calculates a moving average of the measured distance and prints both values in the format of the Serial Plotter.

<Alert type="info">

**Note**: In UWB communication, the controller (also called initiator) is the device that starts and schedules the ranging rounds, and the controlee (also called responder) is the device that answers them. In positioning systems, mobile tags often take the controller role and fixed anchors the controlee role.

</Alert>

The image below shows the setup used in this example, with both devices connected to the same computer:

![Setup of the two-way ranging example](assets/first-use-2.png)

#### Uploading the Sketches

First, connect the UNO UWB Shield to the UNO Q as described in the [Connecting the Shield](#connecting-the-shield) section. Then, connect the UNO Q to your computer with a USB-C cable, open the Arduino IDE, and select the UNO Q board and its port.

Copy and paste the sketch below into a new sketch in the Arduino IDE. This sketch is based on the `UWB_RangingControlee` example of the `UnoQUWBShield` library, with a moving average of the distance and an output format for the Serial Plotter:

```arduino
/**
  Two-Way Ranging Controlee Example for the UNO UWB Shield
  Name: uno_uwb_twr_controlee.ino
  Purpose: This sketch configures the UNO Q with the UNO UWB Shield as a
  controlee (responder) for Two-Way Ranging with an Arduino Stella configured
  as controller. It calculates a moving average of the measured distance and
  prints both values in the format of the Serial Plotter.

  Based on the UWB_RangingControlee example of the UnoQUWBShield library,
  modified by the Arduino Product Experience Team.
  @version 1.0 08/12/26
*/

// Include the Zephyr kernel header, required to create the UWB thread
extern "C" {
#include <zephyr/kernel.h>
}

// Include the UWB library
#include <UnoQUWBShield.h>

// Moving average configuration
#define SAMPLES 10                // Number of samples for the moving average
long distances[SAMPLES] = {0};    // Circular buffer for the distance measurements
int sampleIndex = 0;              // Current position in the circular buffer
int sampleCount = 0;              // Number of valid samples stored in the buffer

/**
  Processes the ranging data received from the UWB stack.
  Calculates the moving average of the distance and prints both values.
  @param rangingData Reference to the UWB ranging data object.
*/
void rangingHandler(UWBRangingData &rangingData) {
  // Process only Two-Way Ranging measurements
  if(rangingData.measureType()==(uint8_t)uwb::MeasurementType::TWO_WAY)
  {
    
    // Get the Two-Way Ranging measurements
    RangingMeasures twr=rangingData.twoWayRangingMeasure();

    // Go through all the available measurements
    for(int j=0;j<rangingData.available();j++)
    {

      // Process only valid measurements
      if(twr[j].status==0 && twr[j].distance!=0xFFFF)
      {
        // Store the new measurement in the circular buffer
        distances[sampleIndex] = twr[j].distance;
        sampleIndex = (sampleIndex + 1) % SAMPLES;
        if (sampleCount < SAMPLES)
          sampleCount++;

        // Calculate the moving average of the stored measurements
        long avg = 0;
        for (int i = 0; i < sampleCount; i++)
          avg += distances[i];
        avg = avg / sampleCount;

        // Print the distance and its average in Serial Plotter format
        Serial.print("Distance(cm):");
        Serial.print(twr[j].distance);
        Serial.print(",Average(cm):");
        Serial.println(avg);
      }
    }
   
  }
  
}

/**
  Runs the UWB code in a dedicated Zephyr thread.
  Starts the UWB stack and the ranging session.
  @param p1 Thread argument required by Zephyr (unused).
  @param p2 Thread argument required by Zephyr (unused).
  @param p3 Thread argument required by Zephyr (unused).
*/
static void uwb_loop(void *p1, void *p2, void *p3) {
  // Zephyr thread functions must receive three arguments. This thread does
  // not use them, so they are cast to void to avoid compiler warnings
  (void)p1;
  (void)p2;
  (void)p3;

  // Define the addresses of this device (0x2222) and of the controller (0x1111)
  uint8_t devAddr[]={0x22,0x22};
  uint8_t destination[]={0x11,0x11};
  UWBMacAddress srcAddr(UWBMacAddress::Size::SHORT,devAddr);
  UWBMacAddress dstAddr(UWBMacAddress::Size::SHORT,destination);

  delay(1000);
  
  // Register the ranging data handler before starting the UWB stack
  UWB.registerRangingCallback(rangingHandler);
  
  // Start the UWB stack, using Serial for the log output
  Serial.println("Starting UWB ...");
  UWB.begin(Serial);
  
  // Wait until the UWB stack is initialized
  while(UWB.state()!=0)
    delay(10);

  // Create the controlee session with the session ID 0x11223344
  Serial.println("Starting session ...");
  UWBRangingControlee myControlee(0x11223344, srcAddr, dstAddr);

  // Prepare the session with the default parameters
  myControlee.init();
  
  // Start the session
  myControlee.start();

  // Keep the thread alive; ranging data is handled by the callback
  while (1)
    delay(10);
}

// Stack and control block of the UWB thread. The thread is created in setup()
// because K_THREAD_DEFINE stops a sketch loaded in dynamic link mode
// (arduino/ArduinoCore-zephyr#243)
K_THREAD_STACK_DEFINE(uwb_stack, 8192);
static struct k_thread uwb_thread;

void setup() {
  // Create the UWB thread, which starts five seconds after boot
  // without waiting for the Serial Monitor
  k_thread_create(&uwb_thread, uwb_stack, K_THREAD_STACK_SIZEOF(uwb_stack),
                  uwb_loop, NULL, NULL, NULL, 8, 0, K_MSEC(5000));

  // Initialize serial communication at 115200 bits per second
  Serial.begin(115200);
  while (!Serial);

#if defined(ARDUINO_UNO_Q)
  // Configure the red LED of the UNO Q
  pinMode(LED4_R, OUTPUT);
  digitalWrite(LED4_R, LOW);
#endif

}

void loop() {
#if defined(ARDUINO_UNO_Q)
  // Toggle the red LED every second to show that the sketch is running
  digitalWrite(LED4_R, !digitalRead(LED4_R));
#endif
  delay(1000);
}
```

Click the **Verify** button to compile the sketch and check for errors, then click the **Upload** button to program the UNO Q.

Next, connect the Arduino Stella to your computer with a second USB-C cable and select it in the Arduino IDE. Copy and paste the sketch below into a new sketch. This sketch is based on the `UWB_Tracker` example of the `StellaUWB` library:

```arduino
/**
  Two-Way Ranging Controller Example for the Arduino Stella
  Name: stella_uwb_twr_controller.ino
  Purpose: This sketch configures the Arduino Stella as a controller
  (initiator) for Two-Way Ranging with a UNO Q with the UNO UWB Shield
  configured as controlee.

  Based on the UWB_Tracker example of the StellaUWB library,
  modified by the Arduino Product Experience Team.
  @version 1.0 08/12/26
*/

// Include the UWB library
#include "StellaUWB.h"

// Define the addresses of this device (0x1111) and of the controlee (0x2222)
uint8_t devAddr[]={0x11,0x11};
uint8_t destination[]={0x22,0x22};
UWBMacAddress srcAddr(UWBMacAddress::Size::SHORT,devAddr);
UWBMacAddress dstAddr(UWBMacAddress::Size::SHORT,destination);

// Create the controller session with the session ID 0x11223344
UWBTracker myTracker(0x11223344,srcAddr,dstAddr);

/**
  Processes the ranging data received from the UWB stack.
  Prints the measurement type and the distance of the valid measurements.
  @param rangingData Reference to the UWB ranging data object.
*/
void rangingHandler(UWBRangingData &rangingData) {
  Serial.print("GOT RANGING DATA - Type: "  );
  Serial.println(rangingData.measureType());

  // Process only Two-Way Ranging measurements
  if(rangingData.measureType()==(uint8_t)uwb::MeasurementType::TWO_WAY)
  {
    
    // Get the Two-Way Ranging measurements
    RangingMeasures twr=rangingData.twoWayRangingMeasure();

    // Go through all the available measurements
    for(int j=0;j<rangingData.available();j++)
    {

      // Process only valid measurements
      if(twr[j].status==0 && twr[j].distance!=0xFFFF)
      {
        Serial.print("Distance: ");
        Serial.println(twr[j].distance);  
      }
    }
   
  }
  
}

void setup() {
  // Initialize serial communication at 115200 bits per second
  Serial.begin(115200);
  
  // Wait up to three seconds for the serial port to open,
  // so the first messages are not lost
  uint32_t t = millis();
  while (!Serial && (millis() - t < 3000)) { delay(10); }
  delay(1000);
 
  // Register the ranging data handler before starting the UWB stack
  UWB.registerRangingCallback(rangingHandler);
  
  // Start the UWB stack
  UWB.begin();
  Serial.println("Starting UWB ...");

  // Wait until the UWB stack is initialized
  while(UWB.state()!=0)
    delay(10);

  Serial.println("Starting session ...");

  // Add the session to the session manager
  UWBSessionManager.addSession(myTracker);

  // Prepare the session with the default parameters
  myTracker.init();
  
  // Start the session
  myTracker.start();
}

void loop() {
  // Ranging data is handled by the callback
  delay(1000);
} 
```

Upload the sketch to the Arduino Stella following the same steps.

<Alert type="info">

**Note**: The session parameters of both sketches already match: the UNO Q uses the address `0x2222` and expects its peer at `0x1111`, while the Arduino Stella uses the address `0x1111` and expects its peer at `0x2222`. Both use the session ID `0x11223344`.

</Alert>

Once both devices are running, the Serial Monitor of the Arduino Stella displays the ranging notifications:

![Arduino Stella Serial Monitor output showing the ranging notifications](assets/first-use-3.png)

Similarly, the Serial Monitor of the UNO Q shows both the raw and the averaged distance measurements, in centimeters:

![UNO Q Serial Monitor output showing distance and average measurements](assets/first-use-4.png)

The output format of the UNO Q is optimized for visualization, showing both the immediate distance readings and the calculated moving average. For example, the line `Distance(cm):37,Average(cm):37` indicates that the devices are approximately 37 centimeters apart.

<Alert type="info">

**Note**: In this configuration, the distance is reported by the UNO Q. The Arduino Stella shows the ranging notifications without the distance.

</Alert>

To plot both values in real time, close the Serial Monitor of the UNO Q and open the Serial Plotter from `Tools > Serial Plotter`:

![Distance and moving average in the Serial Plotter](assets/first-use-5.gif)

The Serial Plotter shows two curves: the measured distance, which follows every variation of the measurements, and its moving average, which changes more smoothly. Move the Arduino Stella closer to and further from the UNO UWB Shield and check that both curves change accordingly. For best results, keep a clear line of sight between both devices.

## Two-Way Ranging

The [Two-Way Ranging Example](#two-way-ranging-example) of the First Use section used the UNO Q with the UNO UWB Shield as the controlee of a ranging session. This section shows the opposite configuration, with the UNO Q as the controller and the Arduino Stella as the controlee, and uses the measured distance to build a proximity detection system with visual feedback on both devices.

![Two-Way ranging example](assets/two-way-1.png)

### How It Works

The example works as described in the following steps:

1. **Session setup**: Both devices start a ranging session with the same session ID (`0x11223344`). The UNO Q uses the address `0x1111` and the Arduino Stella the address `0x2222`.
2. **Ranging rounds**: The UNO Q with the UNO UWB Shield, as the controller (initiator), starts every ranging round. The Arduino Stella, as the controlee (responder), answers.
3. **Distance report**: Each completed ranging round produces a ranging notification with the measured distance on both devices.
4. **Proximity detection**: The UNO Q compares the average distance with a threshold of 100 centimeters and shows the result on its RGB LED. The Arduino Stella changes the blink rate of its white LED according to the distance.

The image below shows the setup used in this example:

![Setup of the proximity detection example](assets/two-way-2.png)

In this configuration, the Arduino Stella does not need to be connected to a computer. It can be powered from a battery and moved freely around the UNO UWB Shield.

### Uploading the Sketches

First, connect the UNO UWB Shield to the UNO Q as described in the [Connecting the Shield](#connecting-the-shield) section. Then, connect the UNO Q to your computer with a USB-C cable, open the Arduino IDE, and select the UNO Q board and its port.

Copy and paste the sketch below into a new sketch in the Arduino IDE:

```arduino
/**
  Two-Way Ranging Controller Example for the UNO UWB Shield
  Name: uno_uwb_twr_controller.ino
  Purpose: This sketch configures the UNO Q with the UNO UWB Shield as a
  controller (initiator) for Two-Way Ranging with an Arduino Stella configured
  as controlee. It calculates a moving average of the measured distance, prints
  the results in the format of the Serial Plotter, and shows the proximity of
  the Arduino Stella on the RGB LED of the UNO Q.

  @author Arduino Product Experience Team
  @version 1.0 09/12/26
*/

// Include the Zephyr kernel header, required to create the UWB thread
extern "C" {
#include <zephyr/kernel.h>
}

// Include the UWB library
#include <UnoQUWBShield.h>

// Moving average configuration
#define SAMPLES 10                 // Number of samples for the moving average
long distances[SAMPLES] = {0};     // Circular buffer for the distance measurements
int sampleIndex = 0;               // Current position in the circular buffer
int sampleCount = 0;               // Number of valid samples stored in the buffer

// Proximity detection configuration
#define NEARBY_THRESHOLD 100       // Distance threshold for the nearby state (cm)
#define CONNECTION_TIMEOUT 2000    // Time without measurements to consider the link lost (ms)

// System state variables, shared between the ranging handler and the main loop
volatile unsigned long lastMeasurement = 0;
volatile long averageDistance = 0;
volatile bool measurementReceived = false;

/**
  Processes the ranging data received from the UWB stack.
  Calculates the moving average of the distance and prints the results.
  @param rangingData Reference to the UWB ranging data object.
*/
void rangingHandler(UWBRangingData &rangingData) {
  // Process only Two-Way Ranging measurements
  if (rangingData.measureType() == (uint8_t)uwb::MeasurementType::TWO_WAY) {
    // Get the Two-Way Ranging measurements
    RangingMeasures twr = rangingData.twoWayRangingMeasure();

    // Go through all the available measurements
    for (int j = 0; j < rangingData.available(); j++) {
      // Process only valid measurements
      if (twr[j].status == 0 && twr[j].distance != 0xFFFF) {
        // Store the new measurement in the circular buffer
        distances[sampleIndex] = twr[j].distance;
        sampleIndex = (sampleIndex + 1) % SAMPLES;
        if (sampleCount < SAMPLES) {
          sampleCount++;
        }

        // Calculate the moving average of the stored measurements
        long avg = 0;
        for (int i = 0; i < sampleCount; i++) {
          avg += distances[i];
        }
        avg = avg / sampleCount;

        // Update the system state used by the main loop
        averageDistance = avg;
        lastMeasurement = millis();
        measurementReceived = true;

        // Print the distance, its average, and the threshold in Serial Plotter format
        Serial.print("Distance(cm):");
        Serial.print(twr[j].distance);
        Serial.print(",Average(cm):");
        Serial.print(avg);
        Serial.print(",Threshold(cm):");
        Serial.println(NEARBY_THRESHOLD);
      }
    }
  }
}

/**
  Sets the color of the RGB LED of the UNO Q (LED4).
  The LED is active low: a LOW level turns a color on.
  @param red True to turn the red color on.
  @param green True to turn the green color on.
  @param blue True to turn the blue color on.
*/
void setStatusLed(bool red, bool green, bool blue) {
  // Red color
  if (red) {
    digitalWrite(LED4_R, LOW);
  } else {
    digitalWrite(LED4_R, HIGH);
  }

  // Green color
  if (green) {
    digitalWrite(LED4_G, LOW);
  } else {
    digitalWrite(LED4_G, HIGH);
  }

  // Blue color
  if (blue) {
    digitalWrite(LED4_B, LOW);
  } else {
    digitalWrite(LED4_B, HIGH);
  }
}

/**
  Runs the UWB code in a dedicated Zephyr thread.
  Starts the UWB stack and the ranging session.
  @param p1 Thread argument required by Zephyr (unused).
  @param p2 Thread argument required by Zephyr (unused).
  @param p3 Thread argument required by Zephyr (unused).
*/
static void uwb_loop(void *p1, void *p2, void *p3) {
  // Zephyr thread functions must receive three arguments. This thread does
  // not use them, so they are cast to void to avoid compiler warnings
  (void)p1;
  (void)p2;
  (void)p3;

  // Define the addresses of this device (0x1111) and of the controlee (0x2222)
  uint8_t devAddr[] = {0x11, 0x11};
  uint8_t destination[] = {0x22, 0x22};
  UWBMacAddress srcAddr(UWBMacAddress::Size::SHORT, devAddr);
  UWBMacAddress dstAddr(UWBMacAddress::Size::SHORT, destination);

  delay(1000);

  // Register the ranging data handler before starting the UWB stack
  UWB.registerRangingCallback(rangingHandler);

  // Start the UWB stack, using Serial for the log output
  Serial.println("Starting UWB ...");
  UWB.begin(Serial);

  // Wait until the UWB stack is initialized
  while (UWB.state() != 0) {
    delay(10);
  }

  // Create the controller session with the session ID 0x11223344
  Serial.println("Starting session ...");
  UWBRangingController myController(0x11223344, srcAddr, dstAddr);

  // Prepare the session with the default parameters
  myController.init();

  // Start the session
  myController.start();

  // Keep the thread alive; ranging data is handled by the callback
  while (1) {
    delay(10);
  }
}

// Stack and control block of the UWB thread. The thread is created in setup()
// because K_THREAD_DEFINE stops a sketch loaded in dynamic link mode
// (arduino/ArduinoCore-zephyr#243)
K_THREAD_STACK_DEFINE(uwb_stack, 8192);
static struct k_thread uwb_thread;

void setup() {
  // Create the UWB thread, which starts five seconds after boot
  k_thread_create(&uwb_thread, uwb_stack, K_THREAD_STACK_SIZEOF(uwb_stack),
                  uwb_loop, NULL, NULL, NULL, 8, 0, K_MSEC(5000));

  // Initialize serial communication at 115200 bits per second
  // and wait up to three seconds for the Serial Monitor
  Serial.begin(115200);
  uint32_t t = millis();
  while (!Serial && (millis() - t < 3000)) {
    delay(10);
  }

  // Configure the RGB LED of the UNO Q and show the link-lost state (blue)
  pinMode(LED4_R, OUTPUT);
  pinMode(LED4_G, OUTPUT);
  pinMode(LED4_B, OUTPUT);
  setStatusLed(false, false, true);
}

void loop() {
  // Check if a valid measurement was received within the timeout
  bool connected = measurementReceived && (millis() - lastMeasurement <= CONNECTION_TIMEOUT);

  if (!connected) {
    // Link lost: blue
    setStatusLed(false, false, true);
  } else if (averageDistance <= NEARBY_THRESHOLD) {
    // Arduino Stella within the threshold: green
    setStatusLed(false, true, false);
  } else {
    // Arduino Stella beyond the threshold: red
    setStatusLed(true, false, false);
  }

  delay(100);
}
```

Click the **Verify** button to compile the sketch and check for errors, then click the **Upload** button to program the UNO Q.

Next, connect the Arduino Stella to your computer and select it in the Arduino IDE. Copy and paste the sketch below into a new sketch:

```arduino
/**
  Two-Way Ranging Controlee Example for the Arduino Stella
  Name: stella_uwb_twr_controlee.ino
  Purpose: This sketch configures the Arduino Stella as a controlee (responder)
  for Two-Way Ranging with a UNO Q with the UNO UWB Shield configured as
  controller. The white LED blinks faster as the measured distance decreases.

  @author Arduino Product Experience Team
  @version 1.0 09/12/26
*/

// Include the UWB library
#include "StellaUWB.h"

// Pin definitions
#define LED_PIN p37                // White LED of the Arduino Stella (active low)

// Distance and timing parameters
#define MAX_DISTANCE 300           // Maximum distance considered for the blink rate (cm)
#define MIN_BLINK_TIME 50          // Fastest blink interval (ms)
#define MAX_BLINK_TIME 1000        // Slowest blink interval (ms)
#define LOST_BLINK_TIME 100        // Blink interval when the link is lost (ms)
#define CONNECTION_TIMEOUT 2000    // Time without measurements to consider the link lost (ms)

// System state variables, shared between the ranging handler and the main loop
volatile unsigned long lastMeasurement = 0;
volatile long lastDistance = 0;
volatile bool newMeasurement = false;
volatile int currentBlinkInterval = MAX_BLINK_TIME;

// LED state variables
unsigned long lastBlink = 0;
bool ledState = false;

// Define the addresses of this device (0x2222) and of the controller (0x1111)
uint8_t devAddr[] = {0x22, 0x22};
uint8_t destination[] = {0x11, 0x11};
UWBMacAddress srcAddr(UWBMacAddress::Size::SHORT, devAddr);
UWBMacAddress dstAddr(UWBMacAddress::Size::SHORT, destination);

// Create the controlee session with the session ID 0x11223344
UWBRangingControlee myControlee(0x11223344, srcAddr, dstAddr);

/**
  Processes the ranging data received from the UWB stack.
  Stores the measured distance and updates the blink interval of the LED.
  @param rangingData Reference to the UWB ranging data object.
*/
void rangingHandler(UWBRangingData &rangingData) {
  // Process only Two-Way Ranging measurements
  if (rangingData.measureType() == (uint8_t)uwb::MeasurementType::TWO_WAY) {
    // Get the Two-Way Ranging measurements
    RangingMeasures twr = rangingData.twoWayRangingMeasure();

    // Go through all the available measurements
    for (int j = 0; j < rangingData.available(); j++) {
      // Process only valid measurements
      if (twr[j].status == 0 && twr[j].distance != 0xFFFF) {
        long distance = twr[j].distance;

        // Calculate the blink interval: the closer the devices, the faster the blink
        if (distance > MAX_DISTANCE) {
          currentBlinkInterval = MAX_BLINK_TIME;
        } else {
          currentBlinkInterval = map(distance, 0, MAX_DISTANCE, MIN_BLINK_TIME, MAX_BLINK_TIME);
        }

        // Store the measurement; it is printed by the main loop
        lastDistance = distance;
        lastMeasurement = millis();
        newMeasurement = true;
      }
    }
  }
}

void setup() {
  // Initialize serial communication at 115200 bits per second
  // and wait up to three seconds for the Serial Monitor
  Serial.begin(115200);
  uint32_t t = millis();
  while (!Serial && (millis() - t < 3000)) {
    delay(10);
  }
  delay(1000);

  // Configure the white LED and turn it off
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, HIGH);

  // Register the ranging data handler before starting the UWB stack
  UWB.registerRangingCallback(rangingHandler);

  // Start the UWB stack
  Serial.println("Starting UWB ...");
  UWB.begin();

  // Wait until the UWB stack is initialized
  while (UWB.state() != 0) {
    delay(10);
  }

  // Add the session to the session manager
  Serial.println("Starting session ...");
  UWBSessionManager.addSession(myControlee);

  // Prepare the session with the default parameters
  myControlee.init();

  // Start the session
  myControlee.start();
}

void loop() {
  unsigned long currentTime = millis();

  // Print the last measured distance in centimeters
  if (newMeasurement) {
    newMeasurement = false;
    Serial.print("Distance(cm):");
    Serial.println(lastDistance);
  }

  // Select the blink interval: fixed when the link is lost,
  // distance-based during normal operation
  unsigned long interval;
  if (currentTime - lastMeasurement > CONNECTION_TIMEOUT) {
    interval = LOST_BLINK_TIME;
  } else {
    interval = currentBlinkInterval;
  }

  // Toggle the LED when the interval has elapsed
  if (currentTime - lastBlink >= interval) {
    lastBlink = currentTime;
    ledState = !ledState;

    if (ledState) {
      digitalWrite(LED_PIN, LOW);
    } else {
      digitalWrite(LED_PIN, HIGH);
    }
  }

  delay(10);
}
```

Upload the sketch to the Arduino Stella following the same steps.

<Alert type="info">

**Note**: The addresses are reversed with respect to the First Use example: the UNO Q uses the address `0x1111` and the Arduino Stella the address `0x2222`. The session ID is the same, `0x11223344`.

</Alert>

### Key Components of the Sketches

The most important parts of both sketches are the following:

1. **UWB Thread**

```arduino
K_THREAD_STACK_DEFINE(uwb_stack, 8192);
static struct k_thread uwb_thread;
```

```arduino
  k_thread_create(&uwb_thread, uwb_stack, K_THREAD_STACK_SIZEOF(uwb_stack),
                  uwb_loop, NULL, NULL, NULL, 8, 0, K_MSEC(5000));
```

On the UNO Q, the UWB code does not run in the `setup()` and `loop()` functions but in a dedicated Zephyr thread, created in `setup()` with its own 8192-byte stack. The thread runs the `uwb_loop()` function and starts five seconds after the board boots. This leaves the `loop()` function free to handle the RGB LED. The Arduino Stella does not need this thread: its sketch starts the UWB stack and the session directly in the `setup()` function.

2. **Session Setup**

```arduino
  UWBRangingController myController(0x11223344, srcAddr, dstAddr);

  // Prepare the session with the default parameters
  myController.init();

  // Start the session
  myController.start();
```

The `UWBRangingController` class configures the session as an initiator in a one-to-one, double-sided two-way ranging (DS-TWR) session. It receives the session ID, the address of the device, and the address of its peer. The Arduino Stella uses the `UWBRangingControlee` class, which configures the opposite role with the same parameters. The session is prepared with the `init()` function and started with the `start()` function.

3. **Ranging Data Handler**

```arduino
      if (twr[j].status == 0 && twr[j].distance != 0xFFFF) {
```

The handler is a callback function, registered with the `UWB.registerRangingCallback()` function, that is called every time the UWB stack reports new ranging data. A measurement is valid when its `status` is `0` and its `distance` is different from `0xFFFF`, a value reserved for invalid distances. On the UNO Q, the handler stores each valid distance in a circular buffer of ten samples, calculates their average, and prints the results.

4. **Proximity Detection on the UNO Q**

```arduino
  bool connected = measurementReceived && (millis() - lastMeasurement <= CONNECTION_TIMEOUT);
```

The `loop()` function of the UNO Q checks every 100 milliseconds if a valid measurement was received during the last two seconds. If so, it compares the average distance with the `NEARBY_THRESHOLD` constant and sets the color of the RGB LED. The threshold and the timeout can be changed with the constants defined at the beginning of the sketch.

5. **Visual Feedback on the Arduino Stella**

```arduino
        if (distance > MAX_DISTANCE) {
          currentBlinkInterval = MAX_BLINK_TIME;
        } else {
          currentBlinkInterval = map(distance, 0, MAX_DISTANCE, MIN_BLINK_TIME, MAX_BLINK_TIME);
        }
```

The handler of the Arduino Stella converts each valid distance into a blink interval with the `map()` function: 50 milliseconds when the devices are next to each other and 1000 milliseconds at 300 centimeters or more. The handler only stores the results, and the `loop()` function prints the distance and toggles the white LED with the calculated interval. If no valid measurement is received during two seconds, the LED blinks at a constant interval of 100 milliseconds.

### Testing the Example

Once both devices are running, the Serial Monitor of the Arduino Stella displays the distance measurements, in centimeters:

![Arduino Stella Serial Monitor output showing distance measurements](assets/two-way-3.png)

Similarly, the Serial Monitor of the UNO Q shows the raw distance, the averaged distance, and the threshold, in centimeters:

![UNO Q Serial Monitor output showing distance, average, and threshold](assets/two-way-4.png)

To plot these values in real time, close the Serial Monitor of the UNO Q and open the Serial Plotter from `Tools > Serial Plotter`:

![Distance, moving average, and threshold in the Serial Plotter](assets/two-way-5.gif)

The Serial Plotter shows the measured distance, its moving average, and the threshold as a horizontal line. Move the Arduino Stella closer to and further from the UNO UWB Shield and check how both curves cross the threshold.

The RGB LED of the UNO Q shows the state of the system, as described in the table below.

| **LED Color** |                          **State**                         |
|:-------------:|:----------------------------------------------------------:|
|    Blue 🔵    | No valid measurements received during the last two seconds |
|    Green 🟢   |        The Arduino Stella is within 100 centimeters        |
|     Red 🔴    |     The Arduino Stella is further than 100 centimeters     |

The white LED of the Arduino Stella blinks faster as the devices get closer, and blinks at a fast and constant rate when no measurements are received.

<Alert type="info">

**Note**: After uploading its sketch, the Arduino Stella can be disconnected from the computer and powered from a battery. Do not connect the USB-C cable while a battery is powering the Arduino Stella.

</Alert>

## One-to-Many Ranging

In a one-to-many (multicast) ranging session, a single controller measures its distance to several controlees within the same session. This section uses this mode to build a multi-tag monitoring system: the UNO Q with the UNO UWB Shield, as a fixed controller, tracks the distance to up to four Arduino Stella boards and identifies each one by its address.

![One-to-many ranging example](assets/one-to-many-1.png)

### Hardware Requirements

This example uses the following hardware in addition to the UNO Q with the UNO UWB Shield:

- Arduino Stella (x1 to x4)
- USB-C® cable (x1 per board)

### How It Works

All the devices use the same session ID (`0x11223344`). The controller holds a list with the addresses of its controlees, as shown in the table below.

|     **Device**    |        **Role**        | **Address** |
|:-----------------:|:----------------------:|:-----------:|
| UNO Q with shield | Controller (initiator) |   `0x1111`  |
|  Arduino Stella 1 |  Controlee (responder) |   `0x2222`  |
|  Arduino Stella 2 |  Controlee (responder) |   `0x3333`  |
|  Arduino Stella 3 |  Controlee (responder) |   `0x4444`  |
|  Arduino Stella 4 |  Controlee (responder) |   `0x5555`  |

The example works as described in the following steps:

1. **Ranging rounds**: In each ranging round, the UNO Q ranges with all the controlees of its list. The addresses without a responding board are skipped.
2. **Tag identification**: Each measurement includes the address of the controlee that answered. The UNO Q uses this address to store the distance of each tag separately.
3. **Monitoring**: The UNO Q prints the distance of every active tag in the format of the Serial Plotter and shows the state of the group on its RGB LED.
4. **Visual feedback**: Each Arduino Stella changes the blink rate of its white LED according to its own distance to the UNO UWB Shield.

The image below shows the setup used in this example:

![Setup of the multi-tag monitoring example](assets/one-to-many-2.png)

### Uploading the Sketches

First, connect the UNO UWB Shield to the UNO Q as described in the [Connecting the Shield](#connecting-the-shield) section. Then, connect the UNO Q to your computer with a USB-C cable, open the Arduino IDE, and select the UNO Q board and its port.

Copy and paste the sketch below into a new sketch in the Arduino IDE:

```arduino
/**
  One-to-Many Ranging Controller Example for the UNO UWB Shield
  Name: uno_uwb_one_to_many_controller.ino
  Purpose: This sketch configures the UNO Q with the UNO UWB Shield as the
  controller (initiator) of a multicast Two-Way Ranging session with up to
  four controlees. It identifies each controlee by its address, prints the
  distance of every active tag in the format of the Serial Plotter, and shows
  the state of the group on the RGB LED of the UNO Q.

  @author Arduino Product Experience Team
  @version 1.0 10/12/26
*/

// Include the Zephyr kernel header, required to create the UWB thread
extern "C" {
#include <zephyr/kernel.h>
}

// Include the UWB library
#include <UnoQUWBShield.h>

// Tag configuration: each tag uses a short address with two equal bytes
// (0x22 corresponds to the address 0x2222)
#define MAX_TAGS 4
const uint8_t tagAddress[MAX_TAGS] = {0x22, 0x33, 0x44, 0x55};

// Monitoring configuration
#define NEARBY_THRESHOLD 100       // Distance threshold for the nearby state (cm)
#define CONNECTION_TIMEOUT 2000    // Time without measurements to consider a tag lost (ms)

// State of each tag, shared between the ranging handler and the main loop
volatile long tagDistance[MAX_TAGS] = {0, 0, 0, 0};
volatile unsigned long tagLastSeen[MAX_TAGS] = {0, 0, 0, 0};
volatile bool tagSeen[MAX_TAGS] = {false, false, false, false};

/**
  Checks if a tag sent a valid measurement within the timeout.
  @param index Position of the tag in the tag list.
  @return True if the tag is active.
*/
bool isTagActive(int index) {
  if (!tagSeen[index]) {
    return false;
  }

  if (millis() - tagLastSeen[index] > CONNECTION_TIMEOUT) {
    return false;
  }

  return true;
}

/**
  Processes the ranging data received from the UWB stack.
  Stores the distance of each tag and prints the distances of the active tags.
  @param rangingData Reference to the UWB ranging data object.
*/
void rangingHandler(UWBRangingData &rangingData) {
  // Process only Two-Way Ranging measurements
  if (rangingData.measureType() != (uint8_t)uwb::MeasurementType::TWO_WAY) {
    return;
  }

  // Get the Two-Way Ranging measurements
  RangingMeasures twr = rangingData.twoWayRangingMeasure();

  // Go through all the available measurements
  for (int j = 0; j < rangingData.available(); j++) {
    // Process only valid measurements
    if (twr[j].status == 0 && twr[j].distance != 0xFFFF) {
      // Find the tag that sent the measurement by its address
      for (int i = 0; i < MAX_TAGS; i++) {
        if (twr[j].peer_addr[0] == tagAddress[i] && twr[j].peer_addr[1] == tagAddress[i]) {
          tagDistance[i] = twr[j].distance;
          tagLastSeen[i] = millis();
          tagSeen[i] = true;
        }
      }
    }
  }

  // Print the distance of every active tag in Serial Plotter format
  bool printed = false;
  for (int i = 0; i < MAX_TAGS; i++) {
    if (isTagActive(i)) {
      Serial.print("Tag_");
      Serial.print(tagAddress[i], HEX);
      Serial.print(tagAddress[i], HEX);
      Serial.print("(cm):");
      Serial.print(tagDistance[i]);
      Serial.print(",");
      printed = true;
    }
  }

  // Close the line with the threshold
  if (printed) {
    Serial.print("Threshold(cm):");
    Serial.println(NEARBY_THRESHOLD);
  }
}

/**
  Sets the color of the RGB LED of the UNO Q (LED4).
  The LED is active low: a LOW level turns a color on.
  @param red True to turn the red color on.
  @param green True to turn the green color on.
  @param blue True to turn the blue color on.
*/
void setStatusLed(bool red, bool green, bool blue) {
  // Red color
  if (red) {
    digitalWrite(LED4_R, LOW);
  } else {
    digitalWrite(LED4_R, HIGH);
  }

  // Green color
  if (green) {
    digitalWrite(LED4_G, LOW);
  } else {
    digitalWrite(LED4_G, HIGH);
  }

  // Blue color
  if (blue) {
    digitalWrite(LED4_B, LOW);
  } else {
    digitalWrite(LED4_B, HIGH);
  }
}

/**
  Runs the UWB code in a dedicated Zephyr thread.
  Starts the UWB stack and the multicast ranging session.
  @param p1 Thread argument required by Zephyr (unused).
  @param p2 Thread argument required by Zephyr (unused).
  @param p3 Thread argument required by Zephyr (unused).
*/
static void uwb_loop(void *p1, void *p2, void *p3) {
  // Zephyr thread functions must receive three arguments. This thread does
  // not use them, so they are cast to void to avoid compiler warnings
  (void)p1;
  (void)p2;
  (void)p3;

  // Define the address of this device (0x1111)
  uint8_t devAddr[] = {0x11, 0x11};
  UWBMacAddress srcAddr(UWBMacAddress::Size::SHORT, devAddr);

  // Define the addresses of the tags (0x2222, 0x3333, 0x4444, and 0x5555)
  uint8_t destination1[] = {tagAddress[0], tagAddress[0]};
  uint8_t destination2[] = {tagAddress[1], tagAddress[1]};
  uint8_t destination3[] = {tagAddress[2], tagAddress[2]};
  uint8_t destination4[] = {tagAddress[3], tagAddress[3]};
  UWBMacAddress dstAddr1(UWBMacAddress::Size::SHORT, destination1);
  UWBMacAddress dstAddr2(UWBMacAddress::Size::SHORT, destination2);
  UWBMacAddress dstAddr3(UWBMacAddress::Size::SHORT, destination3);
  UWBMacAddress dstAddr4(UWBMacAddress::Size::SHORT, destination4);

  // Create the list of destination addresses
  UWBMacAddressList tagList(UWBMacAddress::Size::SHORT);
  tagList.add(dstAddr1);
  tagList.add(dstAddr2);
  tagList.add(dstAddr3);
  tagList.add(dstAddr4);

  delay(1000);

  // Register the ranging data handler before starting the UWB stack
  UWB.registerRangingCallback(rangingHandler);

  // Start the UWB stack, using Serial for the log output
  Serial.println("Starting UWB ...");
  UWB.begin(Serial);

  // Wait until the UWB stack is initialized
  while (UWB.state() != 0) {
    delay(10);
  }

  // Create the multicast controller session with the session ID 0x11223344
  Serial.println("Starting multicast session ...");
  UWBRangingController myController(0x11223344, srcAddr, tagList);

  // Prepare the session with the default parameters
  myController.init();

  // Start the session
  myController.start();

  // Keep the thread alive; ranging data is handled by the callback
  while (1) {
    delay(10);
  }
}

// Stack and control block of the UWB thread. The thread is created in setup()
// because K_THREAD_DEFINE stops a sketch loaded in dynamic link mode
// (arduino/ArduinoCore-zephyr#243)
K_THREAD_STACK_DEFINE(uwb_stack, 8192);
static struct k_thread uwb_thread;

void setup() {
  // Create the UWB thread, which starts five seconds after boot
  k_thread_create(&uwb_thread, uwb_stack, K_THREAD_STACK_SIZEOF(uwb_stack),
                  uwb_loop, NULL, NULL, NULL, 8, 0, K_MSEC(5000));

  // Initialize serial communication at 115200 bits per second
  // and wait up to three seconds for the Serial Monitor
  Serial.begin(115200);
  uint32_t t = millis();
  while (!Serial && (millis() - t < 3000)) {
    delay(10);
  }

  // Configure the RGB LED of the UNO Q and show the no-tags state (blue)
  pinMode(LED4_R, OUTPUT);
  pinMode(LED4_G, OUTPUT);
  pinMode(LED4_B, OUTPUT);
  setStatusLed(false, false, true);
}

void loop() {
  // Count the active tags and check if any of them is beyond the threshold
  int activeTags = 0;
  bool tagBeyondThreshold = false;

  for (int i = 0; i < MAX_TAGS; i++) {
    if (isTagActive(i)) {
      activeTags++;
      if (tagDistance[i] > NEARBY_THRESHOLD) {
        tagBeyondThreshold = true;
      }
    }
  }

  if (activeTags == 0) {
    // No active tags: blue
    setStatusLed(false, false, true);
  } else if (tagBeyondThreshold) {
    // At least one active tag beyond the threshold: red
    setStatusLed(true, false, false);
  } else {
    // All the active tags within the threshold: green
    setStatusLed(false, true, false);
  }

  delay(100);
}
```

Click the **Verify** button to compile the sketch and check for errors, then click the **Upload** button to program the UNO Q.

Next, connect the first Arduino Stella to your computer and select it in the Arduino IDE. Copy and paste the sketch below into a new sketch:

```arduino
/**
  One-to-Many Ranging Tag Example for the Arduino Stella
  Name: stella_uwb_one_to_many_tag.ino
  Purpose: This sketch configures the Arduino Stella as a controlee (responder)
  of a multicast Two-Way Ranging session started by a UNO Q with the UNO UWB
  Shield. The white LED blinks faster as the measured distance decreases.

  @author Arduino Product Experience Team
  @version 1.0 10/12/26
*/

// Include the UWB library
#include "StellaUWB.h"

// Address of this tag: 0x22 corresponds to the address 0x2222.
// Use 0x33, 0x44, or 0x55 for every additional tag
#define TAG_ADDRESS 0x22

// Pin definitions
#define LED_PIN p37                // White LED of the Arduino Stella (active low)

// Distance and timing parameters
#define MAX_DISTANCE 300           // Maximum distance considered for the blink rate (cm)
#define MIN_BLINK_TIME 50          // Fastest blink interval (ms)
#define MAX_BLINK_TIME 1000        // Slowest blink interval (ms)
#define LOST_BLINK_TIME 100        // Blink interval when the link is lost (ms)
#define CONNECTION_TIMEOUT 2000    // Time without measurements to consider the link lost (ms)

// System state variables, shared between the ranging handler and the main loop
volatile unsigned long lastMeasurement = 0;
volatile long lastDistance = 0;
volatile bool newMeasurement = false;
volatile int currentBlinkInterval = MAX_BLINK_TIME;

// LED state variables
unsigned long lastBlink = 0;
bool ledState = false;

/**
  Processes the ranging data received from the UWB stack.
  Stores the measured distance and updates the blink interval of the LED.
  @param rangingData Reference to the UWB ranging data object.
*/
void rangingHandler(UWBRangingData &rangingData) {
  // Process only Two-Way Ranging measurements
  if (rangingData.measureType() == (uint8_t)uwb::MeasurementType::TWO_WAY) {
    // Get the Two-Way Ranging measurements
    RangingMeasures twr = rangingData.twoWayRangingMeasure();

    // Go through all the available measurements
    for (int j = 0; j < rangingData.available(); j++) {
      // Process only valid measurements
      if (twr[j].status == 0 && twr[j].distance != 0xFFFF) {
        long distance = twr[j].distance;

        // Calculate the blink interval: the closer the devices, the faster the blink
        if (distance > MAX_DISTANCE) {
          currentBlinkInterval = MAX_BLINK_TIME;
        } else {
          currentBlinkInterval = map(distance, 0, MAX_DISTANCE, MIN_BLINK_TIME, MAX_BLINK_TIME);
        }

        // Store the measurement; it is printed by the main loop
        lastDistance = distance;
        lastMeasurement = millis();
        newMeasurement = true;
      }
    }
  }
}

void setup() {
  // Initialize serial communication at 115200 bits per second
  // and wait up to three seconds for the Serial Monitor
  Serial.begin(115200);
  uint32_t t = millis();
  while (!Serial && (millis() - t < 3000)) {
    delay(10);
  }
  delay(1000);

  // Configure the white LED and turn it off
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, HIGH);

  // Define the addresses of this tag and of the controller (0x1111)
  uint8_t devAddr[] = {TAG_ADDRESS, TAG_ADDRESS};
  uint8_t destination[] = {0x11, 0x11};
  UWBMacAddress srcAddr(UWBMacAddress::Size::SHORT, devAddr);
  UWBMacAddress dstAddr(UWBMacAddress::Size::SHORT, destination);

  // Register the ranging data handler before starting the UWB stack
  UWB.registerRangingCallback(rangingHandler);

  // Start the UWB stack
  Serial.println("Starting UWB ...");
  UWB.begin();

  // Wait until the UWB stack is initialized
  while (UWB.state() != 0) {
    delay(10);
  }

  // Create the multicast responder session with the session ID 0x11223344
  Serial.println("Starting multicast responder session ...");
  MulticastResponder myTag(0x11223344, srcAddr, dstAddr);

  // Add the session to the session manager
  UWBSessionManager.addSession(myTag);

  // Prepare the session with the default parameters
  myTag.init();

  // Start the session
  myTag.start();
}

void loop() {
  unsigned long currentTime = millis();

  // Print the last measured distance in centimeters
  if (newMeasurement) {
    newMeasurement = false;
    Serial.print("Distance(cm):");
    Serial.println(lastDistance);
  }

  // Select the blink interval: fixed when the link is lost,
  // distance-based during normal operation
  unsigned long interval;
  if (currentTime - lastMeasurement > CONNECTION_TIMEOUT) {
    interval = LOST_BLINK_TIME;
  } else {
    interval = currentBlinkInterval;
  }

  // Toggle the LED when the interval has elapsed
  if (currentTime - lastBlink >= interval) {
    lastBlink = currentTime;
    ledState = !ledState;

    if (ledState) {
      digitalWrite(LED_PIN, LOW);
    } else {
      digitalWrite(LED_PIN, HIGH);
    }
  }

  delay(10);
}
```

Upload the sketch to the Arduino Stella following the same steps.

<Alert type="warning">

**Note**: Every tag needs its own address. Before uploading the sketch to an additional Arduino Stella, change the `TAG_ADDRESS` constant to `0x33`, `0x44`, or `0x55`.

</Alert>

### Key Components of the Sketches

The most important parts of the sketch of the UNO Q are the following:

1. **Destination List**

```arduino
  UWBMacAddressList tagList(UWBMacAddress::Size::SHORT);
  tagList.add(dstAddr1);
  tagList.add(dstAddr2);
  tagList.add(dstAddr3);
  tagList.add(dstAddr4);
```

```arduino
  UWBRangingController myController(0x11223344, srcAddr, tagList);
```

Instead of a single destination address, the sketch creates a `UWBMacAddressList` object and adds the address of each tag to it. When the `UWBRangingController` class receives a list of addresses, it configures the session as multicast and sets the number of controlees to the size of the list.

2. **Tag Identification**

```arduino
        if (twr[j].peer_addr[0] == tagAddress[i] && twr[j].peer_addr[1] == tagAddress[i]) {
          tagDistance[i] = twr[j].distance;
          tagLastSeen[i] = millis();
          tagSeen[i] = true;
        }
```

Each ranging notification contains one measurement for every controlee of the list. The `peer_addr` field of a measurement holds the address of the controlee it belongs to. The handler compares this address with the tag list and stores the distance and the time of the measurement of each tag separately.

3. **Group Monitoring**

```arduino
    if (isTagActive(i)) {
      activeTags++;
      if (tagDistance[i] > NEARBY_THRESHOLD) {
        tagBeyondThreshold = true;
      }
    }
```

A tag is active when it sent a valid measurement during the last two seconds. The `loop()` function counts the active tags and checks if any of them is beyond the threshold of 100 centimeters, and sets the color of the RGB LED accordingly.

On the Arduino Stella, the sketch uses the `MulticastResponder` class, which configures the board as a controlee of a multicast session. The rest of the sketch is the same as in the [Two-Way Ranging](#two-way-ranging) section.

### Testing the Example

Once the UNO Q and the tags are running, the Serial Monitor of the UNO Q shows one line for each ranging round, with the distance of every active tag and the threshold, in centimeters:

![UNO Q Serial Monitor output showing the distance of each tag](assets/one-to-many-3.png)

To plot these values in real time, close the Serial Monitor of the UNO Q and open the Serial Plotter from `Tools > Serial Plotter`:

![Distance of each tag and threshold in the Serial Plotter](assets/one-to-many-4.gif)

The Serial Plotter shows one curve for each active tag and the threshold as a horizontal line. Move the tags closer to and further from the UNO UWB Shield and check how each curve changes independently.

The RGB LED of the UNO Q shows the state of the group of tags, as described in the table below.

| **LED Color** |                          **State**                          |
|:-------------:|:-----------------------------------------------------------:|
|    Blue 🔵    | No tag sent a valid measurement during the last two seconds |
|    Green 🟢   |        All the active tags are within 100 centimeters       |s
|     Red 🔴    |   At least one active tag is further than 100 centimeters   |

The white LED of each Arduino Stella blinks faster as the tag gets closer to the UNO UWB Shield, and blinks at a fast and constant rate when no measurements are received.

## Multi-Session Ranging

In multi-session ranging, a single device runs several ranging sessions at the same time, each one with a different device. Unlike the one-to-many configuration, where all the devices share one session, each tag has its own session with its own parameters. This section uses this mode to track two tags independently: the UNO Q with the UNO UWB Shield, as the anchor, monitors each tag with its own distance threshold and shows the state of each one on a different RGB LED.

![Multi-session ranging example](assets/multi-session-1.png)

### Hardware Requirements

This example uses the following hardware in addition to the UNO Q with the UNO UWB Shield:

- Arduino Stella (x2)
- USB-C® cable (x1 per board)

### How It Works

The anchor runs two sessions, and each tag joins one of them. The table below shows the parameters of each session.

|   **Parameter**    | **Session 1** | **Session 2** |
|:------------------:|:-------------:|:-------------:|
|     Session ID     |   `0x111111`  |   `0x222222`  |
|   Anchor address   |    `0x1111`   |    `0x3333`   |
|     Tag address    |    `0x2222`   |    `0x4444`   |
|    Preamble code   |       10      |       11      |
| Distance threshold |     50 cm     |     150 cm    |
|  RGB LED (UNO Q)   |      LED3     |      LED4     |

The example works as described in the following steps:

1. **Session setup**: The UNO Q starts two sessions, each one with its own session ID, anchor address, and preamble code. Using a different preamble code in each session keeps the sessions from interfering with each other.
2. **Ranging rounds**: In both sessions, the tag is the controller (initiator) that starts the ranging rounds, and the anchor is the controlee (responder) that answers them.
3. **Tag identification**: The UNO Q identifies the tag of each measurement by its address and stores its distance separately.
4. **Independent monitoring**: The UNO Q compares the distance of each tag with the threshold of its session and shows the result on the RGB LED assigned to that tag.

The image below shows the setup used in this example:

![Setup of the multi-session ranging example](assets/multi-session-2.png)

### Uploading the Sketches

First, connect the UNO UWB Shield to the UNO Q as described in the [Connecting the Shield](#connecting-the-shield) section. Then, connect the UNO Q to your computer with a USB-C cable, open the Arduino IDE, and select the UNO Q board and its port.

Copy and paste the sketch below into a new sketch in the Arduino IDE:

```arduino
/**
  Multi-Session Ranging Anchor Example for the UNO UWB Shield
  Name: uno_uwb_multi_session_anchor.ino
  Purpose: This sketch configures the UNO Q with the UNO UWB Shield as an
  anchor that runs two ranging sessions at the same time, each one with a
  different tag. It prints the distance of every active tag in the format of
  the Serial Plotter and shows the state of each tag on a different RGB LED
  of the UNO Q.

  @author Arduino Product Experience Team
  @version 1.0 11/12/26
*/

// Include the Zephyr kernel header, required to create the UWB thread
extern "C" {
#include <zephyr/kernel.h>
}

// Include the UWB library
#include <UnoQUWBShield.h>

// Number of sessions (one tag per session)
#define SESSIONS 2

// Tag of each session: each tag uses a short address with two equal bytes
// (0x22 corresponds to the address 0x2222)
const uint8_t tagAddress[SESSIONS] = {0x22, 0x44};

// Distance threshold of each session (cm)
const long tagThreshold[SESSIONS] = {50, 150};

// RGB LED of each session: LED3 for session 1 and LED4 for session 2
const int ledRed[SESSIONS] = {LED3_R, LED4_R};
const int ledGreen[SESSIONS] = {LED3_G, LED4_G};
const int ledBlue[SESSIONS] = {LED3_B, LED4_B};

// Time without measurements to consider a tag lost (ms)
#define CONNECTION_TIMEOUT 2000

// State of each tag, shared between the ranging handler and the main loop
volatile long tagDistance[SESSIONS] = {0, 0};
volatile unsigned long tagLastSeen[SESSIONS] = {0, 0};
volatile bool tagSeen[SESSIONS] = {false, false};

/**
  Checks if a tag sent a valid measurement within the timeout.
  @param index Position of the tag in the tag list.
  @return True if the tag is active.
*/
bool isTagActive(int index) {
  if (!tagSeen[index]) {
    return false;
  }

  if (millis() - tagLastSeen[index] > CONNECTION_TIMEOUT) {
    return false;
  }

  return true;
}

/**
  Processes the ranging data received from the UWB stack.
  Stores the distance of each tag and prints the distances of the active tags.
  @param rangingData Reference to the UWB ranging data object.
*/
void rangingHandler(UWBRangingData &rangingData) {
  // Process only Two-Way Ranging measurements
  if (rangingData.measureType() != (uint8_t)uwb::MeasurementType::TWO_WAY) {
    return;
  }

  // Get the Two-Way Ranging measurements
  RangingMeasures twr = rangingData.twoWayRangingMeasure();

  // Go through all the available measurements
  bool updated = false;
  for (int j = 0; j < rangingData.available(); j++) {
    // Process only valid measurements
    if (twr[j].status == 0 && twr[j].distance != 0xFFFF) {
      // Find the tag that sent the measurement by its address
      for (int i = 0; i < SESSIONS; i++) {
        if (twr[j].peer_addr[0] == tagAddress[i] && twr[j].peer_addr[1] == tagAddress[i]) {
          tagDistance[i] = twr[j].distance;
          tagLastSeen[i] = millis();
          tagSeen[i] = true;
          updated = true;
        }
      }
    }
  }

  // Print a new line only when a valid measurement was received
  if (!updated) {
    return;
  }

  // Print the distance of every active tag in Serial Plotter format
  bool first = true;
  for (int i = 0; i < SESSIONS; i++) {
    if (isTagActive(i)) {
      if (!first) {
        Serial.print(",");
      }
      Serial.print("Tag_");
      Serial.print(i + 1);
      Serial.print("(cm):");
      Serial.print(tagDistance[i]);
      first = false;
    }
  }
  Serial.println();
}

/**
  Sets the color of one of the RGB LEDs of the UNO Q.
  The LEDs are active low: a LOW level turns a color on.
  @param index Position of the LED in the LED list (0 for LED3, 1 for LED4).
  @param red True to turn the red color on.
  @param green True to turn the green color on.
  @param blue True to turn the blue color on.
*/
void setStatusLed(int index, bool red, bool green, bool blue) {
  // Red color
  if (red) {
    digitalWrite(ledRed[index], LOW);
  } else {
    digitalWrite(ledRed[index], HIGH);
  }

  // Green color
  if (green) {
    digitalWrite(ledGreen[index], LOW);
  } else {
    digitalWrite(ledGreen[index], HIGH);
  }

  // Blue color
  if (blue) {
    digitalWrite(ledBlue[index], LOW);
  } else {
    digitalWrite(ledBlue[index], HIGH);
  }
}

/**
  Runs the UWB code in a dedicated Zephyr thread.
  Starts the UWB stack and the two ranging sessions.
  @param p1 Thread argument required by Zephyr (unused).
  @param p2 Thread argument required by Zephyr (unused).
  @param p3 Thread argument required by Zephyr (unused).
*/
static void uwb_loop(void *p1, void *p2, void *p3) {
  // Zephyr thread functions must receive three arguments. This thread does
  // not use them, so they are cast to void to avoid compiler warnings
  (void)p1;
  (void)p2;
  (void)p3;

  delay(1000);

  // Register the ranging data handler before starting the UWB stack
  UWB.registerRangingCallback(rangingHandler);

  // Start the UWB stack, using Serial for the log output
  Serial.println("Starting UWB ...");
  UWB.begin(Serial);

  // Wait until the UWB stack is initialized
  while (UWB.state() != 0) {
    delay(10);
  }

  // Session 1: anchor 0x1111, tag 0x2222, session ID 0x111111, preamble code 10
  Serial.println("Starting session 1 ...");
  uint8_t anchor1Addr[] = {0x11, 0x11};
  uint8_t tag1Addr[] = {tagAddress[0], tagAddress[0]};
  UWBMacAddress anchor1Mac(UWBMacAddress::Size::SHORT, anchor1Addr);
  UWBMacAddress tag1Mac(UWBMacAddress::Size::SHORT, tag1Addr);

  UWBRangingControlee session1(0x111111, anchor1Mac, tag1Mac);
  session1.appParams.noOfControlees(1);
  session1.appParams.preambleCodeIndex(10);
  session1.appParams.channel(9);
  session1.init();
  session1.start();

  // Session 2: anchor 0x3333, tag 0x4444, session ID 0x222222, preamble code 11
  Serial.println("Starting session 2 ...");
  uint8_t anchor2Addr[] = {0x33, 0x33};
  uint8_t tag2Addr[] = {tagAddress[1], tagAddress[1]};
  UWBMacAddress anchor2Mac(UWBMacAddress::Size::SHORT, anchor2Addr);
  UWBMacAddress tag2Mac(UWBMacAddress::Size::SHORT, tag2Addr);

  UWBRangingControlee session2(0x222222, anchor2Mac, tag2Mac);
  session2.appParams.noOfControlees(1);
  session2.appParams.preambleCodeIndex(11);
  session2.appParams.channel(9);
  session2.init();
  session2.start();

  Serial.println("Multi-session anchor ready!");

  // Keep the thread alive; ranging data is handled by the callback
  while (1) {
    delay(10);
  }
}

// Stack and control block of the UWB thread. The thread is created in setup()
// because K_THREAD_DEFINE stops a sketch loaded in dynamic link mode
// (arduino/ArduinoCore-zephyr#243)
K_THREAD_STACK_DEFINE(uwb_stack, 8192);
static struct k_thread uwb_thread;

void setup() {
  // Create the UWB thread, which starts five seconds after boot
  k_thread_create(&uwb_thread, uwb_stack, K_THREAD_STACK_SIZEOF(uwb_stack),
                  uwb_loop, NULL, NULL, NULL, 8, 0, K_MSEC(5000));

  // Initialize serial communication at 115200 bits per second
  // and wait up to three seconds for the Serial Monitor
  Serial.begin(115200);
  uint32_t t = millis();
  while (!Serial && (millis() - t < 3000)) {
    delay(10);
  }

  // Configure both RGB LEDs of the UNO Q and show the tag-lost state (blue)
  for (int i = 0; i < SESSIONS; i++) {
    pinMode(ledRed[i], OUTPUT);
    pinMode(ledGreen[i], OUTPUT);
    pinMode(ledBlue[i], OUTPUT);
    setStatusLed(i, false, false, true);
  }
}

void loop() {
  // Update the RGB LED of each session
  for (int i = 0; i < SESSIONS; i++) {
    if (!isTagActive(i)) {
      // Tag lost: blue
      setStatusLed(i, false, false, true);
    } else if (tagDistance[i] <= tagThreshold[i]) {
      // Tag within the threshold of its session: green
      setStatusLed(i, false, true, false);
    } else {
      // Tag beyond the threshold of its session: red
      setStatusLed(i, true, false, false);
    }
  }

  delay(100);
}
```

Click the **Verify** button to compile the sketch and check for errors, then click the **Upload** button to program the UNO Q.

Next, connect the first Arduino Stella to your computer and select it in the Arduino IDE. Copy and paste the sketch below into a new sketch:

```arduino
/**
  Multi-Session Ranging Tag Example for the Arduino Stella
  Name: stella_uwb_multi_session_tag.ino
  Purpose: This sketch configures the Arduino Stella as the tag of one of the
  two sessions of a UNO Q with the UNO UWB Shield configured as a multi-session
  anchor. The white LED blinks faster as the measured distance decreases.

  @author Arduino Product Experience Team
  @version 1.0 11/12/26
*/

// Include the UWB library
#include "StellaUWB.h"

// Number of this tag: 1 for the tag of session 1, 2 for the tag of session 2
#define TAG_NUMBER 1

// Session parameters, which must match the parameters of the anchor
#if TAG_NUMBER == 1
#define SESSION_ID 0x111111        // Session ID of session 1
#define TAG_ADDRESS 0x22           // Address of this tag (0x2222)
#define ANCHOR_ADDRESS 0x11        // Address of the anchor in session 1 (0x1111)
#define PREAMBLE_CODE 10           // Preamble code of session 1
#else
#define SESSION_ID 0x222222        // Session ID of session 2
#define TAG_ADDRESS 0x44           // Address of this tag (0x4444)
#define ANCHOR_ADDRESS 0x33        // Address of the anchor in session 2 (0x3333)
#define PREAMBLE_CODE 11           // Preamble code of session 2
#endif

// Pin definitions
#define LED_PIN p37                // White LED of the Arduino Stella (active low)

// Distance and timing parameters
#define MAX_DISTANCE 300           // Maximum distance considered for the blink rate (cm)
#define MIN_BLINK_TIME 50          // Fastest blink interval (ms)
#define MAX_BLINK_TIME 1000        // Slowest blink interval (ms)
#define LOST_BLINK_TIME 100        // Blink interval when the link is lost (ms)
#define CONNECTION_TIMEOUT 2000    // Time without measurements to consider the link lost (ms)

// System state variables, shared between the ranging handler and the main loop
volatile unsigned long lastMeasurement = 0;
volatile long lastDistance = 0;
volatile bool newMeasurement = false;
volatile int currentBlinkInterval = MAX_BLINK_TIME;

// LED state variables
unsigned long lastBlink = 0;
bool ledState = false;

/**
  Processes the ranging data received from the UWB stack.
  Stores the measured distance and updates the blink interval of the LED.
  @param rangingData Reference to the UWB ranging data object.
*/
void rangingHandler(UWBRangingData &rangingData) {
  // Process only Two-Way Ranging measurements
  if (rangingData.measureType() == (uint8_t)uwb::MeasurementType::TWO_WAY) {
    // Get the Two-Way Ranging measurements
    RangingMeasures twr = rangingData.twoWayRangingMeasure();

    // Go through all the available measurements
    for (int j = 0; j < rangingData.available(); j++) {
      // Process only valid measurements
      if (twr[j].status == 0 && twr[j].distance != 0xFFFF) {
        long distance = twr[j].distance;

        // Calculate the blink interval: the closer the devices, the faster the blink
        if (distance > MAX_DISTANCE) {
          currentBlinkInterval = MAX_BLINK_TIME;
        } else {
          currentBlinkInterval = map(distance, 0, MAX_DISTANCE, MIN_BLINK_TIME, MAX_BLINK_TIME);
        }

        // Store the measurement; it is printed by the main loop
        lastDistance = distance;
        lastMeasurement = millis();
        newMeasurement = true;
      }
    }
  }
}

void setup() {
  // Initialize serial communication at 115200 bits per second
  // and wait up to three seconds for the Serial Monitor
  Serial.begin(115200);
  uint32_t t = millis();
  while (!Serial && (millis() - t < 3000)) {
    delay(10);
  }
  delay(1000);

  // Configure the white LED and turn it off
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, HIGH);

  // Define the addresses of this tag and of the anchor
  uint8_t devAddr[] = {TAG_ADDRESS, TAG_ADDRESS};
  uint8_t destination[] = {ANCHOR_ADDRESS, ANCHOR_ADDRESS};
  UWBMacAddress srcAddr(UWBMacAddress::Size::SHORT, devAddr);
  UWBMacAddress dstAddr(UWBMacAddress::Size::SHORT, destination);

  // Register the ranging data handler before starting the UWB stack
  UWB.registerRangingCallback(rangingHandler);

  // Start the UWB stack
  Serial.println("Starting UWB ...");
  UWB.begin();

  // Wait until the UWB stack is initialized
  while (UWB.state() != 0) {
    delay(10);
  }

  // Create the tag session with the session ID and the preamble code of its session
  Serial.println("Starting session ...");
  UWBMultiSessionTag myTag(SESSION_ID, srcAddr, dstAddr, PREAMBLE_CODE);

  // Add the session to the session manager
  UWBSessionManager.addSession(myTag);

  // Prepare the session with the configured parameters
  myTag.init();

  // Start the session
  myTag.start();
}

void loop() {
  unsigned long currentTime = millis();

  // Print the last measured distance in centimeters
  if (newMeasurement) {
    newMeasurement = false;
    Serial.print("Distance(cm):");
    Serial.println(lastDistance);
  }

  // Select the blink interval: fixed when the link is lost,
  // distance-based during normal operation
  unsigned long interval;
  if (currentTime - lastMeasurement > CONNECTION_TIMEOUT) {
    interval = LOST_BLINK_TIME;
  } else {
    interval = currentBlinkInterval;
  }

  // Toggle the LED when the interval has elapsed
  if (currentTime - lastBlink >= interval) {
    lastBlink = currentTime;
    ledState = !ledState;

    if (ledState) {
      digitalWrite(LED_PIN, LOW);
    } else {
      digitalWrite(LED_PIN, HIGH);
    }
  }

  delay(10);
}
```

Upload the sketch to the first Arduino Stella. For the second Arduino Stella, change the `TAG_NUMBER` constant to `2` and upload the sketch again.

<Alert type="info">

**Note**: The `TAG_NUMBER` constant selects all the parameters of the tag at once: the session ID, the addresses, and the preamble code. These parameters must match the parameters of the corresponding session of the anchor.

</Alert>

### Key Components of the Sketches

The most important parts of the sketch of the UNO Q are the following:

1. **Session Setup**

```arduino
  UWBRangingControlee session1(0x111111, anchor1Mac, tag1Mac);
  session1.appParams.noOfControlees(1);
  session1.appParams.preambleCodeIndex(10);
  session1.appParams.channel(9);
  session1.init();
  session1.start();
```

Each session is a `UWBRangingControlee` object with its own session ID and addresses. Before starting the session, the sketch sets its preamble code with the `preambleCodeIndex()` function and its UWB channel with the `channel()` function. Session 2 is created in the same way, with the session ID `0x222222`, the anchor address `0x3333`, and the preamble code 11.

2. **Session Parameters**

```arduino
const uint8_t tagAddress[SESSIONS] = {0x22, 0x44};

// Distance threshold of each session (cm)
const long tagThreshold[SESSIONS] = {50, 150};
```

The parameters that are specific to each session are stored in lists with one value for each session. The first value of each list belongs to session 1 and the second value to session 2. The thresholds can be changed independently for each tag.

3. **Tag Identification**

```arduino
        if (twr[j].peer_addr[0] == tagAddress[i] && twr[j].peer_addr[1] == tagAddress[i]) {
```

Both sessions share the same ranging data handler. The handler uses the `peer_addr` field of each measurement, which holds the address of the tag, to identify the session the measurement belongs to.

4. **Independent Monitoring**

```arduino
    } else if (tagDistance[i] <= tagThreshold[i]) {
      // Tag within the threshold of its session: green
      setStatusLed(i, false, true, false);
```

The `loop()` function goes through both sessions and compares the distance of each tag with the threshold of its own session. The result is shown on the RGB LED assigned to that session: LED3 for session 1 and LED4 for session 2.

On the Arduino Stella, the sketch uses the `UWBMultiSessionTag` class, which receives the session ID, the addresses, and the preamble code of its session. The rest of the sketch is the same as in the [Two-Way Ranging](#two-way-ranging) section.

### Testing the Example

Once the UNO Q and both tags are running, the Serial Monitor of the UNO Q shows the distance of every active tag, in centimeters:

![UNO Q Serial Monitor output showing the distance of each tag](assets/multi-session-3.png)

To plot these values in real time, close the Serial Monitor of the UNO Q and open the Serial Plotter from `Tools > Serial Plotter`:

![Distance of each tag in the Serial Plotter](assets/multi-session-4.gif)

The Serial Plotter shows one curve for each active tag. Move each tag closer to and further from the UNO UWB Shield and check how its curve changes independently from the other one.

Each RGB LED of the UNO Q shows the state of the tag of its session, as described in the table below.

| **LED Color** |                               **State**                              |
|:-------------:|:--------------------------------------------------------------------:|
|    Blue 🔵    | The tag did not send a valid measurement during the last two seconds |
|    Green 🟢   |            The tag is within the threshold of its session            |
|     Red 🔴    |            The tag is beyond the threshold of its session            |

For example, with both tags at 100 centimeters from the UNO UWB Shield, LED3 turns red, because the threshold of session 1 is 50 centimeters, and LED4 turns green, because the threshold of session 2 is 150 centimeters.

The white LED of each Arduino Stella blinks faster as the tag gets closer to the UNO UWB Shield, and blinks at a fast and constant rate when no measurements are received.

## Smartphone Ranging

The UNO UWB Shield can measure its distance to UWB-enabled iOS and Android smartphones. In this configuration, the smartphone and the UNO Q first connect over Bluetooth® Low Energy to exchange the ranging session configuration, then use UWB to measure the distance.

The `UnoQUWBShield` library provides two implementations of this feature, which differ in where the Bluetooth Low Energy connection is handled:

- **`NearbyDemo_App`**: An Arduino App Lab application. The Bluetooth Low Energy connection is handled in the UNO Q's Linux environment, and the sketch handles the UWB session.
- **`NearbyDemo_BLE`**: A sketch for the Arduino IDE. The microcontroller handles the Bluetooth Low Energy connection using the `ArduinoBLE` library.

<Alert type="warning">

**Important note**: Both implementations use the same Bluetooth controller on the UNO Q and cannot run at the same time. Stop the `NearbyDemo_App` application before uploading the `NearbyDemo_BLE` sketch.

</Alert>

### Hardware and Software Requirements

This example uses the following hardware and software in addition to the UNO Q with the UNO UWB Shield:

- UWB-enabled smartphone (x1)
- One of the compatible smartphone apps listed below

The smartphone apps that work with these examples are the following:

- [NXP Trimensions AR](https://apps.apple.com/us/app/nxp-trimensions-ar/id1606143205) (iOS)
- [Qorvo Nearby Interaction](https://apps.apple.com/us/app/qorvo-nearby-interaction/id1615369084) (iOS)
- [NXP Android demo](https://github.com/nxp-uwb/UWBJetpackExample) (Android)
- [Truesense Android demo](https://github.com/Truesense-it/TSUwbDemo-Android) (Android)

### How It Works

The smartphone ranging examples work as described in the following steps:

1. **Advertising**: The UNO Q advertises itself over Bluetooth Low Energy with a name that starts with `TS_DCU150`.
2. **Connection**: The smartphone app finds the UNO Q and connects.
3. **Configuration exchange**: Both devices exchange the UWB ranging session parameters over the Bluetooth Low Energy connection.
4. **UWB ranging**: The ranging session starts, and the UNO Q reports the measured distance.

### Smartphone Ranging with Arduino App Lab

The `NearbyDemo_App` application has three parts: a sketch that runs on the UNO Q microcontroller and handles the UWB session, a Brick that runs the Bluetooth Low Energy service in the Linux environment, and a Python application that forwards data between them through the Bridge.

#### Running the Application

To run the application, follow these steps:

1. Download the `NearbyDemo_App.zip` file from the `extras/app_lab/packages` folder of the [`UnoQUWBShield` library repository](https://github.com/TruesenseUWB/UnoQUWBShield).
2. Open Arduino App Lab, connect to the UNO Q, and import the ZIP file as a new App.
3. Run the App.

![NearbyDemo App in App Lab](assets/app-lab-2.png)

The sketch of the application is shown below:

```arduino
#include <Arduino_RouterBridge.h>
extern "C" {
#include <zephyr/kernel.h>
}

#include <UnoQUWBShield.h>
/**
 * Nearby Interaction with 3rd Party Devices from Apple 
 * (see https://developer.apple.com/nearby-interaction/) 
 * 
 * The implementation also works with UWB-enabled Android devices by using different
 * command IDs
 * 
 * On Arduino UNO Q the BLE connection is managed on the Linux CPU side by a
 * RouterBridge Python brick. The sketch only handles UWB commands received via
 * Arduino_RouterBridge.
 * 
 * The BLE session is used to share the configuration parameters necessary to
 * setup the UWB ranging session
 * 
 * Examples of UWB-enabled apps working with this demo:
 * 
 * NXP Trimensions AR (https://apps.apple.com/us/app/nxp-trimensions-ar/id1606143205) 
 * Qorvo Nearby Interaction (https://apps.apple.com/us/app/qorvo-nearby-interaction/id1615369084)
 * NXP android demo (source code https://github.com/nxp-uwb/UWBJetpackExample)
 * Truesense Android demo (source code https://github.com/Truesense-it/TSUwbDemo-Android)
 * 
 */

// number of connected nearby clients
uint16_t numConnected = 0;

/**
 * @brief notification handler for ranging data
 * 
 * @param rangingData the received data
 */
void rangingHandler(UWBRangingData &rangingData) {
  Serial.print("GOT RANGING DATA - Type: "  );
  Serial.println(rangingData.measureType());

  //nearby interaction is based on Double-sided Two-way Ranging method
  if(rangingData.measureType()==(uint8_t)uwb::MeasurementType::TWO_WAY)
  {
    
    //get the TWR (Two-Way Ranging) measurements
    RangingMeasures twr=rangingData.twoWayRangingMeasure();
    //loop for the number of available measurements
    for(int j=0;j<rangingData.available();j++)
    {
      //if the measure is valid
      if(twr[j].status==0 && twr[j].distance!=0xFFFF)
      {
        //print the measure
        Serial.print("Distance: ");
        Serial.println(twr[j].distance);  
      }
    }
   
  }
  
}

/**
 * @brief callback invoked when a nearby client connects on the CPU-side BLE brick
 * 
 * @param peerId the CPU-side peer identifier
 */
void clientConnected(String peerId) {
  //init the UWB stack upon first connection
  //if (numConnected == 0)
  //  UWB.begin(Serial);  //start the UWB engine, use Serial stream interface for logging
  //increase the number of connected clients
  numConnected++;
  Serial.print("Client connected: ");
  Serial.println(peerId);
}

/**
 * @brief callback for nearby client disconnection
 * 
 * @param peerId the CPU-side peer identifier
 */
void clientDisconnected(String peerId) {
  //find the session related to the device and stop it
  NearbySession &sess = UWBNearbySessionManager.find(peerId);
  if (sess.sessionState() != notCreated)
    sess.stop();
  //decrease the number of connected clients
  if (numConnected > 0)
    numConnected--;
  //deinit the UWB stack if no clients are connected
  //if(numConnected==0)
  //  UWB.end();
  Serial.print("Client disconnected: ");
  Serial.println(peerId);
}

/**
 * @brief callback for when a UWB session with a client is started
 * 
 * @param peerId the CPU-side peer identifier
 */
void sessionStarted(String peerId)
{
  (void)peerId;
  Serial.println("Session started");
}

/**
 * @brief callback for when a UWB session with a client is terminated
 * 
 * @param peerId the CPU-side peer identifier
 */
void sessionStopped(String peerId)
{
  (void)peerId;
  Serial.println("Session stopped");
}
static void uwb_loop(void *p1, void *p2, void *p3) {
  // Zephyr thread functions must receive three arguments. This thread does
  // not use them, so they are cast to void to avoid compiler warnings
  (void)p1;
  (void)p2;
  (void)p3;
  
  //register the callback for ranging data
  UWB.registerRangingCallback(rangingHandler);
  UWB.begin(Serial);
  while(UWB.state()!=0)
    delay(100);
  
  //register the callback for client connection/disconnection events
  UWBNearbySessionManager.onConnect(clientConnected);
  UWBNearbySessionManager.onDisconnect(clientDisconnected);

  //register the callbacks for client session start and stop events
  UWBNearbySessionManager.onSessionStart(sessionStarted);
  UWBNearbySessionManager.onSessionStop(sessionStopped);

  //start RouterBridge and ask the CPU-side brick to advertise as TS_DCU150
  Bridge.begin();
  UWBNearbySessionManager.begin( "TS_DCU150");

  while (1){
    delay(100);
    UWBNearbySessionManager.poll();
  }
}
// The UWB thread is created in setup(): K_THREAD_DEFINE stops a sketch loaded
// in Dynamic link mode (arduino/ArduinoCore-zephyr#243).
K_THREAD_STACK_DEFINE(uwb_stack, 4096);
static struct k_thread uwb_thread;

void setup() {
  // Start the UWB thread 5 s after boot.
  k_thread_create(&uwb_thread, uwb_stack, K_THREAD_STACK_SIZEOF(uwb_stack),
                  uwb_loop, NULL, NULL, NULL, 8, 0, K_MSEC(5000));
 
  Serial.begin();

#if defined(ARDUINO_UNO_Q)
  /* Only the UNO Q has an RGB LED. */
  pinMode(LED4_R, OUTPUT);
  digitalWrite(LED4_R, LOW);
#endif

  Serial.println("nearby interaction app start...");

  
  

}

void loop() {

  delay(100);
  #if defined(ARDUINO_UNO_Q)
  /* Only the UNO Q has an RGB LED. */
 
  digitalWrite(LED4_R, !digitalRead(LED4_R));
#endif
  
  
}
```

#### Key Components of the Sketch

The sketch uses the same ranging data handler and UWB thread structure described in the [Two-Way Ranging](#two-way-ranging) section, with a 4096-byte stack. The parts that are specific to smartphone ranging are the following:

1. **Session Callbacks**

```arduino
  //register the callback for client connection/disconnection events
  UWBNearbySessionManager.onConnect(clientConnected);
  UWBNearbySessionManager.onDisconnect(clientDisconnected);

  //register the callbacks for client session start and stop events
  UWBNearbySessionManager.onSessionStart(sessionStarted);
  UWBNearbySessionManager.onSessionStop(sessionStopped);
```

The `UWBNearbySessionManager` object manages the ranging sessions with the smartphones. The sketch registers four callback functions, which are called when a smartphone connects or disconnects and when its ranging session starts or stops. The `clientDisconnected()` function also stops the session of the smartphone that disconnected.

2. **Bridge and Advertising**

```arduino
  //start RouterBridge and ask the CPU-side brick to advertise as TS_DCU150
  Bridge.begin();
  UWBNearbySessionManager.begin( "TS_DCU150");
```

The `Bridge.begin()` function starts communication with the UNO Q's Linux environment, and the `UWBNearbySessionManager.begin()` function requests the Brick to start advertising. The advertised name is `TS_DCU150` followed by the last three bytes of the board's MAC address (e.g., for `TS_DCU150-A1B2C3`).

3. **Event Processing**

```arduino
  while (1){
    delay(100);
    UWBNearbySessionManager.poll();
  }
```

The thread calls the `UWBNearbySessionManager.poll()` function periodically to process the events received from the Linux environment. The ranging data handler handles ranging notifications asynchronously.

#### Try It Yourself

To test the application, follow these steps:

1. Run the `NearbyDemo_App` application on the UNO Q. The red LED on the UNO Q toggles while the sketch runs.
2. Open a compatible app on your smartphone.
3. In the app's device list, find a device whose name starts with `TS_DCU150` and connect to it.
4. Move the smartphone closer to and farther from the UNO UWB Shield.

![Truesense Android Demo app](assets/android-1.png)

The Arduino App Lab console shows the messages `Client connected` and `Session started`, followed by ranging notifications with the measured distance in centimeters. The smartphone app also shows the distance.

### Smartphone Ranging with the Arduino IDE

The `NearbyDemo_BLE` example provides the same functionality as an Arduino IDE sketch, without the Linux-side application. It requires the `ArduinoBLE` library and can range with several smartphones at the same time.

To use this example, follow these steps:

1. Stop the `NearbyDemo_App` application if it is running on the UNO Q.
2. Open the `NearbyDemo_BLE` example from `File > Examples > UnoQUWBShield` in the Arduino IDE.
3. Upload the sketch to the UNO Q and open the Serial Monitor.
4. Open a compatible app on your smartphone and connect to the device named `TS_DCU150`.

<Alert type="warning">

The `NearbyDemo_BLE` example consists of several source files, so open it from the Examples menu in the Arduino IDE instead of copying it into a new sketch.

</Alert>

Once per second, the Serial Monitor shows one line for each connected smartphone, followed by a summary line, as in the example below:

```bash
[ 42.5s] peer=72:dc:cf:c3:13:25  ranging=61  gap=198ms  rate=5.0/s  gap_avg=199ms  gap_max=210ms  dist=35cm
[ 42.5s] peer=56:33:2d:bf:86:98  ranging=61  gap=396ms  rate=5.0/s  gap_avg=201ms  gap_max=396ms  dist=19cm
[ 42.5s] ble=up  phones=2
```

The table below describes the fields of each line.

| **Field** | **Description**                                                   |
|:---------:|-------------------------------------------------------------------|
|   `peer`  | Bluetooth Low Energy address of the smartphone                    |
| `ranging` | Number of ranging notifications received in the session           |
|   `gap`   | Interval between the last two ranging notifications               |
|   `rate`  | Ranging notifications per second                                  |
| `gap_avg` | Average interval between notifications since the previous line    |
| `gap_max` | Longest interval between notifications since the previous line    |
|   `dist`  | Measured distance to the smartphone, in centimeters               |

The lines that start with `*` report events, such as the connection or disconnection of a smartphone and the start or stop of its ranging session.

## UL-TDoA Anchor

In uplink time difference of arrival (UL-TDoA) systems, the tags transmit only short UWB messages, called blinks, and the anchors record the time each blink arrives. This example configures the UNO Q with the UNO UWB Shield as a UL-TDoA anchor that receives blinks from an Arduino Stella and displays the data in the Arduino App Lab console.

### How It Works

The example uses the `UWB_UltdoaAnchor_App` application in the `UnoQUWBShield` library, which includes a sketch that runs on the UNO Q microcontroller and a Python® application that runs in its Linux environment. The example works as described in the following steps:

1. **Anchor identification**: The Python application sends the board's MAC address to the sketch through the Bridge. The sketch uses this address as the anchor identifier.
2. **Session start**: The sketch starts a UL-TDoA anchor session with the session ID `0x11223344`.
3. **Blink transmission**: The Arduino Stella, as a tag, transmits a blink periodically and turns its UWB radio off until the next one.
4. **Blink reception**: The anchor receives each blink, records its arrival time, and reports the measurement.

<Alert type="info">

Unlike two-way ranging, a single UL-TDoA anchor does not measure distance. The anchor reports the arrival time of each blink, and a position can only be calculated by comparing the arrival times recorded by several anchors.

</Alert>

### Setting Up the Anchor

To set up the anchor, follow these steps:

1. Download the `UWB_UltdoaAnchor_App.zip` file from the `extras/app_lab/packages` folder of the [`UnoQUWBShield` library repository](https://github.com/TruesenseUWB/UnoQUWBShield).
2. Open Arduino App Lab, connect to the UNO Q, and import the ZIP file as a new App.
3. Open the sketch of the App and set the `DEBUG_TDOA_MEASURES` constant to `true`, as shown below.
4. Run the App.

The `DEBUG_TDOA_MEASURES` constant is defined at the beginning of the sketch. Change its default value:

```arduino
static const bool DEBUG_TDOA_MEASURES = false;
```

To the following value:

```arduino
static const bool DEBUG_TDOA_MEASURES = true;
```

With this constant set to `true`, the sketch prints the data of every received blink to the console.

<Alert type="info">

The application is designed to forward measurements to an MQTT broker over Wi-Fi®, which this example does not use. The sketch starts the UL-TDoA session even when the broker is not found.

</Alert>

### Key Components of the Anchor Sketch

The sketch uses the UWB thread described in the [Two-Way Ranging](#two-way-ranging) section. The parts that are specific to the UL-TDoA anchor are the following:

1. **Session Setup**

```arduino
  UWBMacAddress srcAddr(UWBMacAddress::Size::LONG, UWB_DEV_ADDR_ROTATED);
  UWBUltdoaAnchor myAnchor(0x11223344, srcAddr);
  myAnchor.init();
  myAnchor.start();
```

The session is a `UWBUltdoaAnchor` object, created with the session ID and the address of the anchor. The session ID must match the tag's session ID, and the anchor address is built from the board's MAC address.

2. **Ranging Data Handler**

```arduino
  if (rangingData.measureType() == (uint8_t)uwb::MeasurementType::ONE_WAY) {
    if (DEBUG_TDOA_MEASURES)
      printTdoaMeasures(rangingData);
    if (rangingData.available()) {
      RangingMesrTdoas tdoa = rangingData.tdoaMeasure();
      for (int j = 0; j < rangingData.available(); j++)
        notifyTdoaMeasure(rangingData, tdoa[j]);
    }
  }
```

The handler processes one-way measurements instead of two-way measurements. For each received blink, it prints the measurement when `DEBUG_TDOA_MEASURES` is `true`, and calls `notifyTdoaMeasure()`, which sends the measurement to the Python application with the `Bridge.notify()`.

### Setting Up the Tag

The tag is an Arduino Stella running the `UWB_Ultdoatag` example from the `StellaUWB` library. Open the example from `File > Examples > StellaUWB`, or copy and paste the sketch below into a new sketch in the Arduino IDE:

```arduino
[UWB_Ultdoatag sketch, same block as in the previous version of this section]
```

The tag uses the session ID `0x11223344`, the same as the anchor, and by default transmits a blink every two seconds.

### Try It Yourself

To test the example, follow these steps:

1. Run the `UWB_UltdoaAnchor_App` application on the UNO Q.
2. Upload the `UWB_Ultdoatag` sketch to the Arduino Stella and keep the board powered.
3. Check the Arduino App Lab console.

The console first shows the messages `Bridge MAC received`, `Starting UWB ...` and `Starting UL-TDoA anchor session ...`. Then, every time the anchor receives a blink, the red LED on the UNO Q blinks briefly, and the console shows the measurement data. The table below describes the main fields.

|   **Field**  | **Description**                                    |
|:------------:|----------------------------------------------------|
|  `available` | Number of measurements in the notification         |
|   `status`   | Status of the measurement                          |
|     `seq`    | Sequence counter of the notification               |
| `frame type` | Type of the received frame                         |
|   `frameno`  | Frame number of the blink                          |
|    `tx ts`   | Transmission timestamp reported by the tag         |
|    `rx ts`   | Reception timestamp recorded by the anchor         |
|    `txId`    | Identifier of the tag that transmitted the blink   |
|    `nLos`    | Non-line-of-sight indicator of the measurement     |

### Building a Complete System

The `UnoQUWBShield` library also includes the applications to build a complete real-time location system (RTLS): a synchronization anchor (`UWB_UltdoaSyncAnchor_App`) and a positioning server with a web dashboard (`UWB_UltdoaPositioningServer_App`). Because this system requires at least four anchors and an additional UNO Q for the positioning server, it is not covered in this user manual. The applications and their setup instructions are available in the [`UnoQUWBShield` library repository](https://github.com/TruesenseUWB/UnoQUWBShield).

## Support

If you encounter any issues or have questions while working with your UNO UWB Shield, we provide various support resources to help you find answers and solutions.

### Help Center

Explore our Help Center, which offers a collection of articles and guides for the UNO family boards and shields. The Help Center is designed to provide in-depth technical assistance and help you make the most of your device.

- [UNO family Help Center page](https://support.arduino.cc/hc/en-us/sections/360004641859-UNO)

### Forum

Join our community forum to connect with other UNO Q and UNO UWB Shield users, share your experiences, and ask questions. The Forum is an excellent place to learn from others, discuss issues, and discover new ideas and projects related to the UNO UWB Shield.

- [UNO UWB Shield in the Arduino Forum](https://forum.arduino.cc/c/official-hardware/uno-family/uno-uwb-shield/234)

### Contact Us

Please get in touch with our support team if you need personalized assistance or have questions not covered by the help and support resources described before. We are happy to help you with any issues or inquiries about the UNO UWB Shield.

- [Contact us page](https://www.arduino.cc/en/contact-us/)