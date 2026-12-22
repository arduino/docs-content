---
title: 'VENTUNO Q MIPI-CSI Camera Guide'
overwriteSidebar: MIPI-CSI Camera
difficulty: intermediate
description: 'Learn how to connect, detect and stream video from a MIPI-CSI camera module on the Arduino® VENTUNO™ Q using GStreamer.'
tags:
  - Camera
  - MIPI-CSI
  - GStreamer
  - cam-server
  - VLC
  - Linux
author: 'Karl Söderby'
hardware:
  - hardware/14.ventuno/boards/ventuno-q
software:
  - app-lab
---

## Overview

This guide covers how to connect, detect and stream video from a **MIPI-CSI camera module** on the Arduino® VENTUNO™ Q. The board features three dedicated camera connectors driven by the Qualcomm® Dragonwing™ QCS8275's built-in image signal processor (ISP), enabling multi-camera edge AI applications directly on the board.

![VENTUNO Q MIPI / CSI connector](assets/ventuno-camera-connector.png)

## Compatible Camera Modules

The following camera sensors are currently supported and tested on the VENTUNO Q:

| Sensor | Example module                                                                                                | Sensor name in `dmesg` | Tested modes                        |
| ------ | ------------------------------------------------------------------------------------------------------------- | ---------------------- | ----------------------------------- |
| IMX577 | [Arducam IMX577 Mini](https://www.arducam.com/arducam-imx577-mini-camera-module-for-qualcomm-rb3g2.html)      | `cmk_imx577`           | Up to 3840x2160 @ 30 fps            |
| IMX219 | IMX219-based modules (2-lane and 4-lane variants)                                                             | `rpi_imx219`           | 1280x720 @ 30 fps                   |
| OV5647 | OV5647-based modules                                                                                          | `rpi_ov5647`           | Up to 2592x1944 @ 15 fps (max)      |

All of the supported sensors can capture at **1280x720 @ 15 fps**. The recording commands and scripts in this guide use this mode by default, so they work with any of the cameras above. See [Supported Resolutions](#supported-resolutions) to use a higher resolution or framerate with your sensor.

<Alert type="info">

**Note:** Support for the IMX219 and OV5647 sensors requires the latest version of the camera packages. If you installed the camera support before, follow the steps in [Update an Existing Installation](#update-an-existing-installation).

</Alert>

The camera hardware is managed by a single background service, `cam-server` (the QMMF, Qualcomm Multimedia Framework, camera daemon), which every capture pipeline in this guide talks to as a client. Three ready-to-use Python scripts are provided further down to cover the most common ways of viewing the feed:

| Script                   | Output                                   | View with                                                        | Quality / efficiency                                                                  |
| ------------------------ | ---------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `camera_test.py`         | Local display connected to the VENTUNO Q | Nothing extra, the video appears in a window on the board itself | Hardware H264 round-trip (encode + decode), best for measuring local pipeline latency |
| `camera_rtsp_server.py`  | RTSP stream over the network             | VLC, `ffplay`, or any RTSP-capable player                        | Best, hardware H264 at low bandwidth                                                  |
| `camera_mjpeg_server.py` | HTTP MJPEG stream over the network       | Any web browser, plain URL or `<img>` tag                        | Simplest client, but higher bandwidth (a full JPEG per frame)                         |

<Alert type="info">

**Note:** Only one of these scripts (or any other camera client) can run at a time, `cam-server` serves a single active capture session against the hardware. Stop one before starting another.

</Alert>

## Goals

- Learn about the three onboard MIPI CSI-2 camera connectors.
- Install the GStreamer plugins required for hardware-accelerated camera capture.
- Detect a connected camera module from the board's shell.
- Record a video stream to a file.
- Stream the camera feed locally to a display connected to the VENTUNO Q.
- Stream the camera feed over the network to VLC (or another RTSP player).
- Stream the camera feed over the network to a web browser (MJPEG).

## Hardware & Software Requirements

### Hardware Requirements

- [Arduino® VENTUNO™ Q](https://store.arduino.cc/products/ventuno-q) (1x)
- [Arduino® USB-C Power Supply (65W)](https://store.arduino.cc/products/usb-c-power-supply-65w) (1x)
- MIPI-CSI camera module based on a [compatible sensor](#compatible-camera-modules) (IMX577, IMX219 or OV5647) (1x)
- HDMI display + cable (only required for the [Local Display Stream](#local-display-stream) section)
- A second computer or phone on the same network as the VENTUNO Q (only required for the [VLC Stream](#vlc-stream-rtsp) and [Browser Stream](#browser-stream-mjpeg) sections)

### Software Requirements

- [Arduino App Lab](https://www.arduino.cc/en/software/#app-lab-section)
- [VLC media player](https://www.videolan.org/vlc/) (only required for the [VLC Stream](#vlc-stream-rtsp) section), or another RTSP-capable player such as `ffplay`
- A web browser (only required for the [Browser Stream](#browser-stream-mjpeg) section)

## Hardware Overview

The VENTUNO Q features **three dedicated MIPI CSI-2 camera connectors** (CAMERA0, CAMERA1, CAMERA2), each driven by the Qualcomm® Spectra™ 692 ISP inside the Dragonwing™ QCS8275. This allows simultaneous connection of up to three independent cameras for multi-camera edge AI applications such as stereo vision, 360° capture, or multi-angle object detection.

Each connector is a **22-pin FPC connector** (TF31-22S-0.5SH, 0.5 mm pitch) carrying a full **4-lane MIPI CSI-2** interface, an I²C control bus, one GPIO control line, and a 3.3 V power rail. ESD protection is provided on all high-speed data lanes (RCLAMP0524TCT) and on the power and I²C lines (DF2B7ASL,L3F).

| Connector | Label   | Interface         | Control                | Power |
| --------- | ------- | ----------------- | ---------------------- | ----- |
| J3_1      | CAMERA2 | MIPI CSI-2 4-lane | I²C4 + 1× GPIO (3.3 V) | 3.3 V |
| J3_3      | CAMERA1 | MIPI CSI-2 4-lane | I²C2 + 1× GPIO (3.3 V) | 3.3 V |
| J3_2      | CAMERA0 | MIPI CSI-2 4-lane | I²C0 + 1× GPIO (3.3 V) | 3.3 V |

The GPIO line on each connector (Pin 17) is typically used for camera reset and power-enable control. The I²C bus (SCL/SDA, 3.3 V) is used to configure the camera sensor registers.

## Accessing the Board Shell

To follow the steps in this guide, you need to access the VENTUNO Q's shell. This can be done using `ssh`, `adb`, or by opening a terminal directly on the board in [Single Board Computer (SBC) mode](/tutorials/ventuno-q/user-manual/#single-board-computer-sbc-mode).

To connect via `adb`, connect a USB-C® cable between the VENTUNO Q and your computer, then run:

```bash
adb shell
```

To connect via `ssh`, ensure the VENTUNO Q is connected to the same network as your computer, then run:

```bash
ssh arduino@<ip-address>
```

<Alert type="info">

For more alternatives to remotely access your board, please see the [VENTUNO Q User Manual](/tutorials/ventuno-q/user-manual/#access-via-ssh-or-adb-terminal).

</Alert>

## Connect the Camera Module

![Connecting a camera to the CAMERA0 CSI connector](assets/csi-connector.png)

<Alert type="warning">

**Warning:** Make sure the VENTUNO Q is powered OFF when connecting a camera module to one of the CSI connectors.

</Alert>

Connect your [compatible camera module](#compatible-camera-modules) to any of the three CAMERA connectors (CAMERA0, CAMERA1 or CAMERA2), making sure the flex cable's contacts face the correct direction as indicated by the connector's latch. Once connected, power on the board.

## Install GStreamer

To use a camera connected via MIPI-CSI, we need to install a specific version of `gstreamer`, more specifically `gstreamer1.0-plugins-qcom`.

Open a shell on your board (as described [above](#accessing-the-board-shell)), and install the package:

```bash
sudo apt update
sudo apt upgrade -y
sudo apt install gstreamer1.0-plugins-qcom -y
```

Reboot the board after the installation:

```bash
sudo reboot
```

### Update an Existing Installation

If you have already installed the camera support on your board, update the packages to get support for the latest camera sensors:

```bash
sudo apt update
sudo apt upgrade -y
```

Then reload the camera kernel module and restart the camera server:

```bash
sudo systemctl stop cam-server
sudo modprobe -r camera_qcs8300
sudo modprobe camera_qcs8300
sudo systemctl start cam-server
```

<Alert type="info">

If the module reload fails (for example `modprobe: FATAL: Module camera_qcs8300 is in use`), or the camera is not detected afterwards, reboot the board with `sudo reboot` instead. A reboot always loads the updated camera stack cleanly.

</Alert>

## Detect the Camera

Once the board has rebooted, open a new shell and run the following command to check whether the camera sensor was detected during boot:

```bash
sudo dmesg | grep Probe
```

You should see something akin to:

```bash
[   28.182686] CAM_INFO: CAM-SENSOR: cam_sensor_driver_cmd: 1250: Probe failed for cmk_imx577 slot:23, slave_addr:0x34, sensor_id:0x577
[   28.213671] CAM_INFO: CAM-SENSOR: cam_sensor_driver_cmd: 1250: Probe failed for cmk_imx577 slot:24, slave_addr:0x34, sensor_id:0x577
[   28.231128] CAM_INFO: CAM-SENSOR: cam_sensor_driver_cmd: 1250: Probe failed for cmk_imx577 slot:25, slave_addr:0x34, sensor_id:0x577
[   28.268640] CAM_INFO: CAM-SENSOR: cam_sensor_driver_cmd: 1290: Probe success for cmk_imx577 slot:26,slave_addr:0x34,sensor_id:0x577
[   28.688703] CAM_INFO: CAM-SENSOR: cam_sensor_driver_cmd: 1250: Probe failed for cmk_imx577 slot:27, slave_addr:0x34, sensor_id:0x577
```

Look for the `Probe success` line (in this case, the 4th entry). This means the camera is identified and is working.

The sensor name in the `Probe success` line tells you which camera was detected (see the `dmesg` names in [Compatible Camera Modules](#compatible-camera-modules)). For example, an IMX219 and an OV5647 camera module show up as:

```bash
[   27.117409] CAM_INFO: CAM-SENSOR: cam_sensor_driver_cmd: 1290: Probe success for rpi_imx219 slot:24,slave_addr:0x20,sensor_id:0x219
[   23.906322] CAM_INFO: CAM-SENSOR: cam_sensor_driver_cmd: 1290: Probe success for rpi_ov5647 slot:27,slave_addr:0x6c,sensor_id:0x5647
```

<Alert type="note">

The `Probe failed` lines are expected. The kernel scans several sensor driver slots, for every supported sensor, before finding the one that matches your connected camera, only the `Probe success` line confirms a working connection.

</Alert>

<Alert type="warning">

If the output contains a line with `kobject_add_internal failed ... with -EEXIST`, the camera driver is in a faulty state (typically after a crash or an incomplete module reload). Reboot the board with `sudo reboot` before continuing.

</Alert>

## Supported Resolutions

The camera is configured through the **caps filter** in each GStreamer pipeline (for example `video/x-raw,format=NV12,width=1280,height=720,framerate=15/1`). The resolution and framerate you request must be supported by the sensor:

- A **framerate** above the sensor's maximum fails immediately with a `can't handle caps` error (see [Troubleshooting](#unsupported-framerate-or-resolution-error)). This does not affect the camera stack, so you can simply correct the command and run it again.
- An unsupported **resolution** within the sensor's range does not always produce a clean error. Instead, the pipeline may hang or the camera server may crash, and a reboot may be needed to recover (see [Troubleshooting](#pipeline-hangs-or-un-recoverable-error)).

| Sensor | Max framerate | Recommended caps                                                                   | Notes                                                                                                                                          |
| ------ | ------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| IMX577 | 30 fps        | `width=1920,height=1080,framerate=30/1` or `width=3840,height=2160,framerate=30/1` | 1280x720 can also be used.                                                                                                                     |
| IMX219 | 30 fps        | `width=1280,height=720,framerate=30/1`                                             | Both `NV12` and `NV12_Q08C` formats can be used. **1920x1080 is not supported**, and causes the camera to stop with an `un-recovarable error`. |
| OV5647 | **15 fps**    | `width=1280,height=720,framerate=15/1`                                             | 640x480, 1920x1080 and the full 2592x1944 also work. Both `NV12` and `NV12_Q08C` formats can be used. **`framerate=30/1` is not supported.**   |

The recording commands and scripts in this guide use **1280x720 @ 15 fps** by default, which works with all supported sensors. To get a smoother stream with an IMX577 or IMX219, change the framerate to `30/1` (in the scripts, set `FRAMERATE = 30` at the top of the file). With an IMX577 or OV5647, you can also increase the resolution by changing the `WIDTH` and `HEIGHT` values.

<Alert type="info">

To check the limits of the connected camera, run `gst-inspect-1.0 qtiqmmfsrc` and look at the `video_%u` pad template. The `width`, `height` and `framerate` ranges listed there are the ones the connected sensor accepts, for example `framerate: [ 0/1, 15/1 ]` for the OV5647.

</Alert>

<Alert type="info">

When using more than one camera, the `camera=N` index does not necessarily match the physical connector number. Run `journalctl -b -u cam-server --no-pager | grep sensorName` to see which sensor is assigned to each camera index (`cameraId`).

</Alert>

## Capture a Video Recording

To test the camera, we can record a video stream sample, and save it locally.

Run the following command to start a recording. End the recording with `CTRL + C`. The video file will be found in the same directory the command was run from (or in a different location if specified with the `location` flag).

**Any supported camera (720p @ 15 fps):**

```bash
gst-launch-1.0 -e qtiqmmfsrc camera=0 ! video/x-raw,format=NV12,width=1280,height=720,framerate=15/1 ! queue ! v4l2h264enc capture-io-mode=4 output-io-mode=5 ! queue ! h264parse ! mp4mux ! queue ! filesink location=capture.mp4
```

Once the recording works, you can use a higher resolution or framerate supported by your sensor (see [Supported Resolutions](#supported-resolutions)):

**IMX577 (4K @ 30 fps):**

```bash
gst-launch-1.0 -e qtiqmmfsrc camera=0 name=camsrc video_0::type=preview ! video/x-raw,format=NV12_Q08C,width=3840,height=2160,framerate=30/1,interlace-mode=progressive,colorimetry=bt601 ! queue ! v4l2h264enc capture-io-mode=4 output-io-mode=5 ! h264parse ! mp4mux ! queue ! filesink location=capture.mp4
```

**IMX219 (720p @ 30 fps):**

```bash
gst-launch-1.0 -e qtiqmmfsrc camera=0 ! video/x-raw,format=NV12,width=1280,height=720,framerate=30/1 ! queue ! v4l2h264enc capture-io-mode=4 output-io-mode=5 ! queue ! h264parse ! mp4mux ! queue ! filesink location=capture.mp4
```

**OV5647 (full resolution 2592x1944 @ 15 fps):**

```bash
gst-launch-1.0 -e qtiqmmfsrc camera=0 ! video/x-raw,format=NV12,width=2592,height=1944,framerate=15/1 ! queue ! v4l2h264enc capture-io-mode=4 output-io-mode=5 ! queue ! h264parse ! mp4mux ! queue ! filesink location=capture.mp4
```

Always stop the recording with `CTRL + C` and wait for the `Freeing pipeline ...` message. The `-e` flag makes GStreamer finish the file properly when you press `CTRL + C`, otherwise the MP4 file cannot be played.

<Alert type="info">

To record a fixed duration instead (for example 10 seconds), prefix the command with `timeout -s INT 10`. The `-s INT` part is required: it sends the same signal as `CTRL + C`. A plain `timeout 10` stops the recording without finishing the file, leaving it unplayable.

</Alert>

<Alert type="info">

The `camera=0` parameter selects the first detected camera. Use `camera=1` or `camera=2` to record from additional cameras instead.

</Alert>

To view the recording on your local machine, simply pull it from where the video was saved using either `adb pull /home/arduino/<recording>` or via `scp pull arduino@<board-ip>:/home/arduino/<recording>`

## Local Display Stream

To preview the camera feed on a display connected directly to the VENTUNO Q (over HDMI), use the `camera_test.py` script. It captures from the camera, round-trips the frames through hardware H264 encode/decode, and renders the result in a window via `waylandsink`, printing the capture-to-display latency once per second.

Pipeline: `qtiqmmfsrc → v4l2h264enc → h264parse → v4l2h264dec → waylandsink`

<Alert type="note">

You need a display connected via HDMI to the VENTUNO Q to use this example.

</Alert>

### Dependencies

| Package                             | Provides                                                   |
| ----------------------------------- | ---------------------------------------------------------- |
| `qcom-camera-server`                | The `cam-server` service that owns the camera hardware     |
| `gstreamer1.0-plugins-qcom-qmmfsrc` | `qtiqmmfsrc`, the camera source element                    |
| `gstreamer1.0-plugins-qcom-good`    | `v4l2h264enc` / `v4l2h264dec`, hardware H264 encode/decode |
| `gstreamer1.0-plugins-qcom-bad`     | `h264parse`                                                |
| `libgstreamer-qcom1.0-0`            | Core pipeline elements (`queue`, bus)                      |
| `python3-gi`                        | Python bindings for GStreamer (`import gi`)                |

All of the packages above ship pre-installed on the VENTUNO Q board image. If one is missing, for example after a custom image build, install them with:

```bash
sudo apt update
sudo apt install -y qcom-camera-server gstreamer1.0-plugins-qcom-qmmfsrc gstreamer1.0-plugins-qcom-good gstreamer1.0-plugins-qcom-bad libgstreamer-qcom1.0-0 python3-gi
```

### Create the Script

Create the script directly on the board using `nano`:

```bash
nano camera_test.py
```

Or, if you'd rather write the file on your computer, transfer it to the board with `scp` or `adb`:

```bash
scp camera_test.py arduino@<ip-address>:/home/arduino/
# or, over USB-C®:
adb push camera_test.py /home/arduino/
```

Paste in the contents of the script below, then save and exit (`CTRL+X`, then `Y`, then `Enter`).

**camera_test.py**

```python
import os
import signal
import sys
import time

# Must be set before GStreamer/Wayland touches the display — do this first,
# so the script works whether it's launched from the graphical session or
# from a plain SSH/serial shell that never inherited these.
os.environ.setdefault("XDG_RUNTIME_DIR", f"/run/user/{os.getuid()}")
os.environ.setdefault("WAYLAND_DISPLAY", "wayland-0")

import gi

gi.require_version("Gst", "1.0")
from gi.repository import Gst, GLib

_wayland_socket = os.path.join(
    os.environ["XDG_RUNTIME_DIR"], os.environ["WAYLAND_DISPLAY"]
)
HAS_DISPLAY = os.path.exists(_wayland_socket)

if HAS_DISPLAY:
    _SINK = "waylandsink name=sink sync=false"
else:
    print(
        f"no wayland compositor socket at {_wayland_socket} — "
        "running headless, dropping frames via fakesink instead of displaying them",
        file=sys.stderr,
    )
    _SINK = "fakesink name=sink sync=false"

# Capture resolution and framerate. 1280x720 @ 15 fps works with all
# supported sensors. The IMX577 and IMX219 can use FRAMERATE = 30, the
# OV5647 is limited to 15. The IMX577 and OV5647 can also use 1920x1080,
# the IMX219 does NOT support 1920x1080.
WIDTH = 1280
HEIGHT = 720
FRAMERATE = 15

PIPELINE_DESC = (
    "qtiqmmfsrc camera=0 name=camsrc video_0::type=preview ! "
    f"video/x-raw,format=NV12_Q08C,width={WIDTH},height={HEIGHT},framerate={FRAMERATE}/1,"
    "interlace-mode=progressive,colorimetry=bt601 ! "
    "queue ! v4l2h264enc capture-io-mode=4 output-io-mode=5 ! h264parse ! "
    "v4l2h264dec ! video/x-raw,format=NV12 ! "
    f"queue ! {_SINK}"
)

PRINT_INTERVAL_S = 1.0


def main():
    Gst.init(None)
    pipeline = Gst.parse_launch(PIPELINE_DESC)
    sink = pipeline.get_by_name("sink")
    sinkpad = sink.get_static_pad("sink")

    last_print = [0.0]

    def on_probe(pad, info):
        buf = info.get_buffer()
        if buf is None or buf.pts == Gst.CLOCK_TIME_NONE:
            return Gst.PadProbeReturn.OK

        now_wall = time.monotonic()
        if now_wall - last_print[0] < PRINT_INTERVAL_S:
            return Gst.PadProbeReturn.OK
        last_print[0] = now_wall

        clock = pipeline.get_clock()
        if clock is None:
            return Gst.PadProbeReturn.OK
        running_time = clock.get_time() - pipeline.get_base_time()
        latency_ms = (running_time - buf.pts) / 1e6
        print(f"latency (capture -> encode -> decode -> display): {latency_ms:.2f} ms")
        return Gst.PadProbeReturn.OK

    sinkpad.add_probe(Gst.PadProbeType.BUFFER, on_probe)

    loop = GLib.MainLoop()

    def on_bus_message(bus, message):
        t = message.type
        if t == Gst.MessageType.ERROR:
            err, debug = message.parse_error()
            print(f"gst error: {err} ({debug})", file=sys.stderr)
        elif t == Gst.MessageType.EOS:
            loop.quit()
        return True

    bus = pipeline.get_bus()
    bus.add_signal_watch()
    bus.connect("message", on_bus_message)

    def shutdown():
        print("\nstopping...")
        pipeline.set_state(Gst.State.NULL)
        loop.quit()
        return GLib.SOURCE_REMOVE

    GLib.unix_signal_add(GLib.PRIORITY_DEFAULT, signal.SIGINT, shutdown)

    pipeline.set_state(Gst.State.PLAYING)
    try:
        loop.run()
    finally:
        pipeline.set_state(Gst.State.NULL)


if __name__ == "__main__":
    main()
```

### Run the Script

```bash
python3 camera_test.py
```

After running the script, you should see the logs in the terminal (latency), and a live camera feed should appear on your display.

![Video recording via MIPI-CSI camera](assets/ventuno-camera-stream-mipi-csi.png)

## VLC Stream (RTSP)

To view the camera feed remotely, `camera_rtsp_server.py` wraps the same capture and hardware H264 encode in an embedded RTSP server (`GstRtspServer`), so any RTSP-capable player on the network can pull the stream on demand. Nothing is displayed locally, the client does its own decoding.

Pipeline (built and run internally by `GstRtspMediaFactory`): `qtiqmmfsrc → v4l2h264enc → h264parse → rtph264pay (pay0)`

### Dependencies

This builds on the same packages as the [Local Display Stream](#local-display-stream), plus:

| Package                      | Provides                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------- |
| `libgstrtspserver-1.0-0`     | RTSP server shared library                                                      |
| `gir1.2-gst-rtsp-server-1.0` | Python bindings for `GstRtspServer` (`from gi.repository import GstRtspServer`) |

`libgstrtspserver-1.0-0` ships pre-installed, but `gir1.2-gst-rtsp-server-1.0` does not. Install it with:

```bash
sudo apt update
sudo apt install -y gir1.2-gst-rtsp-server-1.0
```

You will also need [VLC media player](https://www.videolan.org/vlc/) (or `ffplay`) installed on the computer or phone used to view the stream.

### Create the Script

Create the script directly on the board using `nano`:

```bash
nano camera_rtsp_server.py
```

Or, if you'd rather write the file on your computer, transfer it to the board with `scp` or `adb`:

```bash
scp camera_rtsp_server.py arduino@<ip-address>:/home/arduino/
# or, over USB-C®:
adb push camera_rtsp_server.py /home/arduino/
```

Paste in the contents of the script below, then save and exit (`CTRL+X`, then `Y`, then `Enter`).

**camera_rtsp_server.py**

```python
import os
import signal
import sys

# Must be set before GStreamer touches the display — do this first, before
# any gi import, so the script works from SSH/serial too, not just a
# graphical session.
os.environ.setdefault("XDG_RUNTIME_DIR", f"/run/user/{os.getuid()}")
os.environ.setdefault("WAYLAND_DISPLAY", "wayland-0")

import gi

gi.require_version("Gst", "1.0")
gi.require_version("GstRtspServer", "1.0")
from gi.repository import Gst, GstRtspServer, GLib

RTSP_PORT = "8554"
RTSP_MOUNT = "/test"

# Capture resolution and framerate. 1280x720 @ 15 fps works with all
# supported sensors. The IMX577 and IMX219 can use FRAMERATE = 30, the
# OV5647 is limited to 15. The IMX577 and OV5647 can also use 1920x1080,
# the IMX219 does NOT support 1920x1080.
WIDTH = 1280
HEIGHT = 720
FRAMERATE = 15

# Same qtiqmmfsrc capture + hardware h264 encode as camera_test.py, but
# payloaded as RTP instead of decoded back to a local waylandsink — the
# remote client does its own decoding.
PIPELINE_DESC = (
    "qtiqmmfsrc camera=0 name=camsrc video_0::type=preview ! "
    f"video/x-raw,format=NV12_Q08C,width={WIDTH},height={HEIGHT},framerate={FRAMERATE}/1,"
    "interlace-mode=progressive,colorimetry=bt601 ! "
    "queue ! v4l2h264enc capture-io-mode=4 output-io-mode=5 ! h264parse ! "
    "rtph264pay name=pay0 pt=96"
)


def main():
    Gst.init(None)

    server = GstRtspServer.RTSPServer()
    server.set_service(RTSP_PORT)

    factory = GstRtspServer.RTSPMediaFactory()
    factory.set_launch(PIPELINE_DESC)
    # Shared: one capture/encode session feeds every connected client,
    # instead of trying to open the camera again per client.
    factory.set_shared(True)

    # Keep track of the running media, so it can be stopped cleanly on exit.
    # Otherwise cam-server keeps the camera session open after the script
    # ends, and the next camera client fails with "Failed to Open Camera!".
    medias = []
    factory.connect("media-configure", lambda _factory, media: medias.append(media))

    mounts = server.get_mount_points()
    mounts.add_factory(RTSP_MOUNT, factory)

    server.attach(None)

    loop = GLib.MainLoop()

    def shutdown(*_):
        print("\nstopping...")
        for media in medias:
            media.unprepare()
        loop.quit()
        return GLib.SOURCE_REMOVE

    GLib.unix_signal_add(GLib.PRIORITY_DEFAULT, signal.SIGINT, shutdown)
    GLib.unix_signal_add(GLib.PRIORITY_DEFAULT, signal.SIGTERM, shutdown)

    print(f"RTSP stream ready — connect from another device with:")
    print(f"  rtsp://<board-ip>:{RTSP_PORT}{RTSP_MOUNT}")
    sys.stdout.flush()

    try:
        loop.run()
    finally:
        pass


if __name__ == "__main__":
    main()
```

### Run the Script

```bash
python3 camera_rtsp_server.py
```

Find the board's IP address (needed to connect from another device):

```bash
hostname -I
```

### View the Stream in VLC

1. Open VLC on a computer connected to the same network as the VENTUNO Q, then go to **File > Open Network...**

   ![Open Network in VLC](assets/cam-vlc-access.png)

2. Enter the stream URL `rtsp://<board-ip>:8554/test`, replacing `<board-ip>` with your board's IP address, and click **Open**:

   ![VLC playing the RTSP camera stream](assets/cam-vlc-access-2.png)

The camera only starts when the first client connects, so the first second of the stream may look dark or distorted (color banding or wrong colors) while the camera adjusts its exposure and white balance. The image settles after a moment.

<Alert type="info">

You can also use `ffplay` or `gst-launch-1.0` from a terminal instead of VLC:

```bash
ffplay rtsp://<board-ip>:8554/test
# or
gst-launch-1.0 rtspsrc location=rtsp://<board-ip>:8554/test ! rtph264depay ! h264parse ! avdec_h264 ! autovideosink
```

</Alert>

## Browser Stream (MJPEG)

For the simplest client-side experience, `camera_mjpeg_server.py` captures hardware-encoded JPEG frames directly from `qtiqmmfsrc` (no software `jpegenc`/`videoconvert` needed, the ISP emits JPEG natively) and serves them over plain HTTP as a `multipart/x-mixed-replace` stream, the classic MJPEG format that any browser can render directly, with no extra plugins or player needed.

Pipeline: `qtiqmmfsrc (image/jpeg output) → appsink`, with a background Python `http.server` pushing each new frame to connected clients as it arrives.

### Dependencies

This builds on the same base packages as the [Local Display Stream](#local-display-stream), plus:

| Package                     | Provides  |
| --------------------------- | --------- |
| `gstreamer1.0-plugins-base` | `appsink` |

All of the packages required for this script ship pre-installed on the VENTUNO Q board image, no additional installation is required. The script itself only relies on Python's standard library (`threading`, `http.server`) in addition to `python3-gi`.

### Create the Script

Create the script directly on the board using `nano`:

```bash
nano camera_mjpeg_server.py
```

Or, if you'd rather write the file on your computer, transfer it to the board with `scp` or `adb`:

```bash
scp camera_mjpeg_server.py arduino@<ip-address>:/home/arduino/
# or, over USB-C®:
adb push camera_mjpeg_server.py /home/arduino/
```

Paste in the contents of the script below, then save and exit (`CTRL+X`, then `Y`, then `Enter`).

**camera_mjpeg_server.py**

```python
import os
import signal
import sys
import threading

# Must be set before GStreamer touches the display — do this first, before
# any gi import, so the script works from SSH/serial too, not just a
# graphical session.
os.environ.setdefault("XDG_RUNTIME_DIR", f"/run/user/{os.getuid()}")
os.environ.setdefault("WAYLAND_DISPLAY", "wayland-0")

import gi

gi.require_version("Gst", "1.0")
from gi.repository import Gst, GLib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HTTP_PORT = 8080
BOUNDARY = "frame"

# qtiqmmfsrc's video pad can emit hardware-encoded JPEG directly — no
# software jpegenc/videoconvert needed. Lower framerate than the H264
# pipelines since each MJPEG frame is a full independent JPEG.
# 1280x720 @ 15 fps works with all supported sensors.
WIDTH = 1280
HEIGHT = 720
FRAMERATE = 15

PIPELINE_DESC = (
    "qtiqmmfsrc camera=0 name=camsrc video_0::type=preview ! "
    f"image/jpeg,width={WIDTH},height={HEIGHT},framerate={FRAMERATE}/1 ! "
    "appsink name=sink emit-signals=true max-buffers=1 drop=true sync=false"
)

latest_frame = None
frame_lock = threading.Lock()
frame_available = threading.Condition(frame_lock)


def on_new_sample(sink):
    global latest_frame
    sample = sink.emit("pull-sample")
    if sample is None:
        return Gst.FlowReturn.OK
    buf = sample.get_buffer()
    ok, mapinfo = buf.map(Gst.MapFlags.READ)
    if not ok:
        return Gst.FlowReturn.OK
    data = bytes(mapinfo.data)
    buf.unmap(mapinfo)
    with frame_available:
        latest_frame = data
        frame_available.notify_all()
    return Gst.FlowReturn.OK


class MjpegHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path not in ("/", "/stream"):
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Age", "0")
        self.send_header("Cache-Control", "no-cache, private")
        self.send_header("Pragma", "no-cache")
        self.send_header(
            "Content-Type", f"multipart/x-mixed-replace; boundary={BOUNDARY}"
        )
        self.end_headers()
        last_sent = None
        try:
            while True:
                with frame_available:
                    frame_available.wait(timeout=2.0)
                    frame = latest_frame
                if frame is None or frame is last_sent:
                    continue
                last_sent = frame
                self.wfile.write(f"--{BOUNDARY}\r\n".encode())
                self.wfile.write(b"Content-Type: image/jpeg\r\n")
                self.wfile.write(f"Content-Length: {len(frame)}\r\n\r\n".encode())
                self.wfile.write(frame)
                self.wfile.write(b"\r\n")
        except (BrokenPipeError, ConnectionResetError):
            pass

    def log_message(self, format, *args):
        pass  # quiet by default; comment out to debug per-request logging


def main():
    Gst.init(None)
    pipeline = Gst.parse_launch(PIPELINE_DESC)
    sink = pipeline.get_by_name("sink")
    sink.connect("new-sample", on_new_sample)

    bus = pipeline.get_bus()
    bus.add_signal_watch()

    def on_bus_message(bus, message):
        if message.type == Gst.MessageType.ERROR:
            err, debug = message.parse_error()
            print(f"gst error: {err} ({debug})", file=sys.stderr)
        return True

    bus.connect("message", on_bus_message)
    pipeline.set_state(Gst.State.PLAYING)

    server = ThreadingHTTPServer(("0.0.0.0", HTTP_PORT), MjpegHandler)
    threading.Thread(target=server.serve_forever, daemon=True).start()

    loop = GLib.MainLoop()

    def shutdown(*_):
        print("\nstopping...")
        server.shutdown()
        pipeline.set_state(Gst.State.NULL)
        loop.quit()
        return GLib.SOURCE_REMOVE

    GLib.unix_signal_add(GLib.PRIORITY_DEFAULT, signal.SIGINT, shutdown)
    GLib.unix_signal_add(GLib.PRIORITY_DEFAULT, signal.SIGTERM, shutdown)

    print("MJPEG stream ready — open in a browser at:")
    print(f"  http://<board-ip>:{HTTP_PORT}/stream")
    sys.stdout.flush()

    try:
        loop.run()
    finally:
        pipeline.set_state(Gst.State.NULL)


if __name__ == "__main__":
    main()
```

### Run the Script

```bash
python3 camera_mjpeg_server.py
```

Find the board's IP address (needed to connect from another device):

```bash
hostname -I
```

### View the Stream in a Browser

Open a browser on any device connected to the same network as the VENTUNO Q, and navigate to `http://<board-ip>:8080/stream`.

![Viewing the MJPEG camera stream in a browser](assets/cam-browser-access.png)

You can also embed the stream in a web page with a plain `<img>` tag:

```bash
<img src="http://<board-ip>:8080/stream">
```

## Troubleshooting

### No "Probe success" Line in `dmesg`

If you cannot find a `Probe success` line, verify that:

- The camera module is based on one of the [compatible sensors](#compatible-camera-modules). Other sensors are not currently supported (more modules will be added)
- The flex cable is fully inserted and locked in the connector's latch. Note that even the slightest misalignment may be enough for a faulty connection. Also, ensure the orientation of the cable is correct.
- The board was rebooted **after** installing `gstreamer1.0-plugins-qcom`.
- The camera packages are up to date. Support for the IMX219 and OV5647 was added in a later package version, see [Update an Existing Installation](#update-an-existing-installation).

### Unsupported Framerate or Resolution Error

If a recording command fails immediately with an error like:

```bash
WARNING: erroneous pipeline: could not link qmmfsrc0 to queue0, qmmfsrc0 can't handle caps video/x-raw, format=(string)NV12, width=(int)1280, height=(int)720, framerate=(fraction)30/1
```

or a script fails with `could not link camsrc to queue0 ... can't handle caps`, the requested framerate or resolution is outside the range of the connected sensor. The most common cause is requesting `framerate=30/1` with an OV5647, which is limited to 15 fps. With the RTSP script, the same problem shows up on the client side as a `503 (Service Unavailable)` error when connecting.

Lower the framerate (or `FRAMERATE` value in the scripts) to `15/1`, or check the limits of your sensor in [Supported Resolutions](#supported-resolutions). This error does not affect the camera stack, so no restart is needed.

### Pipeline Hangs or "Un-Recoverable Error"

If a pipeline or script prints `Camera device encountered an un-recovarable error`, or gets stuck without producing any video, the requested resolution is most likely not supported by your sensor. For example, the IMX219 does not support 1920x1080. Check the [Supported Resolutions](#supported-resolutions) table and adjust the caps (or the `WIDTH` / `HEIGHT` values in the scripts).

After such an error, the camera stack is often left in a faulty state, and following pipelines may also hang. To recover, try the following steps in order:

1. Restart the camera server:

   ```bash
   sudo systemctl restart cam-server
   ```

2. If the camera still does not work, reload the camera kernel module:

   ```bash
   sudo systemctl stop cam-server
   sudo modprobe -r camera_qcs8300
   sudo modprobe camera_qcs8300
   sudo systemctl start cam-server
   ```

3. If the problem persists, reboot the board. This always restores the camera stack to a clean state:

   ```bash
   sudo reboot
   ```

### Recorded MP4 File Cannot Be Played

The recording was stopped without finishing the file. Stop recordings with `CTRL + C` (and keep the `-e` flag in the command), or use `timeout -s INT <seconds>` for fixed-length recordings. A plain `timeout` or `kill` stops the pipeline without writing the end of the file.

### Local Stream Shows a Black Screen

- Confirm a display is connected over HDMI **before** powering on the board.
- Check whether the script's output reports running headless. If it does, the Wayland compositor socket was not found, double check the display connection.

### "Failed to Open Camera!" Error

`cam-server` only supports a single active capture session. This error usually means:

- Another script (or client) is already using the camera. Stop it first, only one of `camera_test.py`, `camera_rtsp_server.py` or `camera_mjpeg_server.py` can run at a time.
- A previous script was killed uncleanly (for example with `kill -9`, or a crash), leaving `cam-server`'s internal session state stuck. Clear it by restarting the service:

  ```bash
  sudo systemctl restart cam-server
  ```

### Cannot Connect to the RTSP or MJPEG Stream

- Confirm the board and the viewing device are on the same network, and that you are using the board's current IP address (`hostname -I`).
- Check that nothing on the board (a firewall or `ufw`) is blocking the required port, `8554/tcp` for RTSP or `8080/tcp` for MJPEG.
- Neither stream uses authentication or TLS, this is fine on a trusted local network, but the ports should not be exposed directly to the internet without adding your own authentication or a VPN.

## Conclusion

In this guide, you learned how to connect a MIPI-CSI camera module to the Arduino® VENTUNO™ Q, install the required GStreamer plugins, confirm the camera is detected, and record video with GStreamer. You also set up three different ways of viewing the live feed: locally on a connected display, remotely in VLC over RTSP, and remotely in a web browser over MJPEG. From here, you can build on these pipelines to feed camera frames into edge AI applications running locally on the board.

<Alert type="info">

To learn more about the VENTUNO Q's camera connectors, visit the [VENTUNO Q User Manual](/tutorials/ventuno-q/user-manual/#mipi--csi-camera).

</Alert>
