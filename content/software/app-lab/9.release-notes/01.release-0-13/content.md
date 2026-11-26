---
title: 'App Lab Release Notes 0.13.0'
overwriteSidebar: Release 0.13.0
tags: [app-lab, releases]
description: 'This article contains release notes for App Lab version 0.13.0.'
author: Arduino Team
---

## Overview

This page contains release notes for Arduino App Lab. Download the latest version from the [Arduino Software page](https://www.arduino.cc/en/software/#app-lab-section).

## Release 0.13.0 [2026.11.20]

This release adds automatic board disconnect handling, third-party Brick registry commands in Arduino App CLI, and four new AI Bricks. It also introduces 18 new AI models, two VENTUNO Q Inspirations, and updates to Agent Mode and App releases.

### What's New

* **Automatic Board Disconnect Handling:** When you unplug a connected board or it loses its network connection, App Lab closes the dropped session and returns to the board selection screen. Disconnected Network Mode boards stay hidden while stale mDNS records clear, and USB port forwards stay intact when you switch boards. See [Board Selection](../../configure/config/#board-selection-connected-mode).
* **Stale Reference Detection on Agent File Renames:** When the AI agent renames or moves a file, App Lab scans your App for stale Python imports and file paths. It reports those lines back so the agent updates them automatically. See [Agent Mode](../../integrations/agent-mode/).
* **Edge Impulse Download Diagnostics:** When an Edge Impulse model download fails, App Lab now shows the specific cause instead of a truncated technical error. It reports network problems, expired sessions or unauthorized access, and missing projects or impulses.
* **App Release Dialog Updates:** In the **Create release** dialog, App Lab now enables **Include data associated with the App** by default while the App is not running. **Release label** accepts up to 15 characters and filters out special characters as you type. Installing an `.ard` file now displays the App's emoji icon and shows dedicated **Release already exists** and **This release is invalid** error dialogs. See [Create an App Release](../../apps/manage-apps/#create-an-app-release).

### Arduino App CLI 0.15

* **Third-Party Bricks Index Commands:** Search and manage third-party Bricks from a configured Bricks index (`ARDUINO_APP_CLI__BRICKS_INDEX_URL`). New commands include `brick update-index`, `brick search`, `brick install`, and `brick uninstall`. The `brick list` command now shows a `VERSION` column and lists installed third-party Bricks. See [Manage Apps Using Arduino App CLI](../../cli/cli/#bricks).
* **Comma-Separated Bricks on App Creation:** `app new --bricks` now also accepts comma-separated Brick lists (such as `--bricks arduino:web_ui,arduino:dbstorage_sqlstore`).
* **Import, Stop & Pull Reliability:** App imports drop the 100 MB per-file cap for disk-space checks and stay hidden from `app list` while staging. The `app stop` command now waits for containers to stop, Docker pulls surface stream errors, and remote directory listings preserve escaped filenames. A new AppArmor Docker profile is also included.

### New Bricks, Models & Examples

* **Decision Model Brick:** Answers typed choice, score, or yes/no questions with calibrated probabilities on UNO Q and VENTUNO Q (`arduino:decision_model`).
* **Large Language Model Family:** Added **Large Language Model - Multimodal** (`arduino:multimodal_llm` on VENTUNO Q) for text, image, and audio chat. Renamed `arduino:llm` to **Large Language Model - Text** and `arduino:vlm` to **Large Language Model - Vision**, and added UNO Q Vision-Language Model (VLM) support.
* **OCR & Video Object Tracking Bricks (VENTUNO Q):** Read text from images with Optical Character Recognition (OCR) on the NPU (`arduino:ocr`). Track objects across video frames with stable identities and line-crossing counts (`arduino:video_object_tracking`).
* **18 New AI Models:** Added EasyOCR, YoloX medium, YoloX small object tracker, Whisper Base, and Whisper Medium (quantized). Also added MiniCPM5, Qwen 3.5, SmolVLM2, Gemma 4 Multimodal, and six vLLM-SR decision models. See the [Model Catalog](../../integrations/models/#model-catalog).
* **New Inspirations & Brick Examples:** Added **Feed the Mascot** and **People Counter** for VENTUNO Q, plus 15 usage examples for the new AI Bricks. See [Inspirations and Examples](../../getting-started/examples/).

### Fixes

* **Agent Panel & Runtime Progress:** Opening the Agent panel in the editor now aligns with the editor tabs bar so the **Run** button stays in place. Agent runtime installs keep showing their progress if you leave **Settings** or **Agent mode** and return. When App Lab cannot verify a provider API key online right away, it shows a warning toast and checks the key on your first message. Zooming in no longer shows a horizontal scrollbar in the chat input.
* **Close Console During Start or Stop:** The **Console** panel still opens automatically when an App starts or stops, and you can now **Close** it while the operation continues.
* **VENTUNO Q Flash Notice & Board Name Reset:** On a VENTUNO Q, **Install another OS version (flash)** in **Settings** reminds you to back up personal data first. After flashing a board, App Lab clears its cached custom board name so the reconnected board shows its actual default name. Restoring an edited board name in **Settings** also clears any previous validation error.
* **File Tree, Menus & App Names:** Renamed **Create new file** to **Create file** and targeted the App root after clearing the tree selection. Fixed WebKit ignoring the first press after a file-tree drag, and delegated App name validation to `arduino-app-cli`.
* **Custom Bricks, Cloud Avatar & Flasher:** Creating a Custom Brick no longer shows a `"Couldn't open the file."` error notification. In **Connect your device to Arduino Cloud**, your personal space (`My Cloud`) now shows the first letter of your name or email. Fixed the image-flashing tutorial link in the outdated-board dialog and prevented double-pressing **Start flashing** from starting two flashes. Also positioned the editor `+` tab menu below its button and improved the contrast of the selected board in the status bar.

### Release Information

App Lab updates automatically the next time you open it. All releases are available on [GitHub](https://github.com/arduino/arduino-app-lab/releases).
