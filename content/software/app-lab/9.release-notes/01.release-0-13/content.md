---
title: 'App Lab Release Notes 0.13.0'
overwriteSidebar: Release 0.13.0
tags: [app-lab, releases]
description: 'This article contains release notes for App Lab version 0.13.0.'
author: Arduino Team
---

## Overview

This page contains release notes for Arduino App Lab. Download the latest version from the [Arduino Software page](https://www.arduino.cc/en/software/#app-lab-section).

## Release 0.13.0 [2026.12.09]

This release adds **Reload** for running Apps, **Codex** in Agent Mode, **Search in files**, a redesigned Editor sidebar with **Community** Bricks and version management, a revamped **AI models** table, automatic board disconnect handling, smart App reloads in Arduino App CLI 0.15, four new AI Bricks, and 19 new AI models.

### What's New

* **Reload a Running App:** Edit files, run **Replace all**, or add Bricks while an App is running and select **Reload** in the editor header to apply your changes without manually stopping and starting. Minor Python edits reload in place, while sketch or Brick changes stop and restart automatically (prompting first for any missing Brick setup). Requires Arduino App CLI 0.15 on the board. See [Reload a Running App](../../apps/run/#reload-a-running-app).
* **Codex in Agent Mode (Preview):** Install and connect OpenAI **Codex** with your ChatGPT account (browser sign-in on desktop or one-time **Device code** in SBC Mode) or an OpenAI API key. Also adds **Search models** in the Agent Mode model picker when 15 or more models are available, and restricts Claude Code and Codex to approval-gated modes (**Default** and **Plan Mode** for Claude Code). See [Agent Mode](../../integrations/agent-mode/).
* **Search in Files:** Search and replace across all files and Custom Bricks in an App from the Editor sidebar or with `⇧⌘F` (`Ctrl+Shift+F`), supporting **Match case**, **Match whole word**, **Use regular expression**, **Files to include** / **Files to exclude**, **Replace all**, and **Undo**. See [Search in Files](../../apps/develop-apps/#search-in-files).
* **Editor Sidebar & Community Bricks:** The Editor sidebar now includes an activity bar with inline **Files**, **Bricks**, **Sketch libraries**, and **Search in files** panels. Browse and filter **Arduino** and **Community** Bricks by **Source** and **Status**, install Community Bricks on the board, and manage releases in the new **Versions** tab (**Pin a version**, **Always use the latest version**, **Uninstall a version**, **Uninstall Brick**). See [Use Bricks in Arduino App Lab](../../bricks/use-bricks/).
* **Revamped AI Models Table & Model Card:** The **AI models** tab now displays built-in and custom models in a single table (**Select model** / **Available models**) with an **Add model** menu (**Add model from Hugging Face** and **Train new AI model**) and **Model card** popovers showing runtime, publisher, hardware acceleration (**NPU**), resolution, and size. Edge Impulse object detection projects are now also offered for **Video Object Tracking**. See [AI Models](../../integrations/models/).
* **Automatic Board Disconnect Handling:** When you unplug a connected board or it loses its network connection, App Lab closes the dropped session and returns to the board selection screen. Disconnected Network Mode boards stay hidden while stale mDNS records clear, and USB port forwards stay intact when you switch boards. See [Board Selection](../../configure/config/#board-selection-connected-mode).
* **Stale Reference Detection on Agent File Renames:** When the AI agent renames or moves a file, App Lab scans your App for stale Python imports and file paths. It reports those lines back so the agent updates them automatically. See [Agent Mode](../../integrations/agent-mode/).
* **Edge Impulse Download Diagnostics:** When an Edge Impulse model download fails, App Lab now shows the specific cause instead of a truncated technical error. It reports network problems, expired sessions or unauthorized access, and missing projects or impulses.
* **App Release Dialog Updates:** In the **Create release** dialog, App Lab now enables **Include data associated with the App** by default while the App is not running. **Release label** accepts up to 15 characters and filters out special characters as you type. Installing an `.ard` file now displays the App's emoji icon, shows model download progress, and shows dedicated **Release already exists** and **This release is invalid** error dialogs. Releases don't support Community Bricks yet. See [Create an App Release](../../apps/manage-apps/#create-an-app-release).
* **macOS 13 Minimum Version:** App Lab on macOS now requires macOS 13 (Ventura) or later. See [Setup Arduino App Lab on macOS](../../setup/macos/).

### Arduino App CLI 0.15

* **Third-Party Bricks Index & App Support:** Search, install, and manage third-party Bricks from a configured Bricks index (`ARDUINO_APP_CLI__BRICKS_INDEX_URL`) with `brick update-index`, `brick search`, `brick install`, and `brick uninstall`, plus daemon APIs for App Lab. `brick list` now shows `INSTALLED` and `LATEST` columns, and `app new --bricks` accepts comma-separated lists with optional `ID@VERSION` pinning. See [Manage Apps Using Arduino App CLI](../../cli/cli/#bricks).
* **Smart App Restart:** `app restart` now reloads an App in place when changes are minor—running Python through a warm container launcher and skipping unchanged sketch compilation—and adds `--force` (`-f`) to always stop and start. App releases are always stopped and started.
* **Import, Stop & Pull Reliability:** App imports drop the 100 MB per-file cap for disk-space checks and stay hidden from `app list` while staging. The `app stop` command runs `pre_stop` hooks and waits for containers to stop, Docker pulls surface stream errors, `app start` skips redundant image checks, and remote directory listings preserve escaped filenames. A new AppArmor Docker profile is also included.

### New Bricks, Models & Examples

* **Decision Model Brick:** Answers typed choice, score, or yes/no questions with calibrated probabilities on UNO Q and VENTUNO Q (`arduino:decision_model`).
* **Large Language Model Family:** Added **Large Language Model - Multimodal** (`arduino:multimodal_llm` on VENTUNO Q) for text, image, and audio chat. Renamed `arduino:llm` to **Large Language Model - Text** and `arduino:vlm` to **Large Language Model - Vision**, and added UNO Q Vision-Language Model (VLM) support.
* **OCR & Video Object Tracking Bricks (VENTUNO Q):** Read text from images with Optical Character Recognition (OCR) on the NPU (`arduino:ocr`). Track objects across video frames with stable identities and line-crossing counts (`arduino:video_object_tracking`).
* **19 New AI Models:** Added EasyOCR, YoloX medium object detection, YoloX small and medium object trackers, Whisper Base, and Whisper Medium (quantized). Also added MiniCPM5, Qwen 3.5, SmolVLM2, Gemma 4 Multimodal, and six vLLM-SR decision models. See the [Model Catalog](../../integrations/models/#model-catalog).
* **New Inspirations & Brick Examples:** Added **Feed the Mascot** and **People Counter** for VENTUNO Q, plus 15 usage examples for the new AI Bricks. See [Inspirations and Examples](../../getting-started/examples/).

### Fixes

* **Agent Panel & Runtime Progress:** Opening the Agent panel in the editor now aligns with the editor tabs bar so the **Run** button stays in place. Agent runtime installs keep showing their progress if you leave **Settings** or **Agent mode** and return. When App Lab cannot verify a provider API key online right away, it shows a warning toast and checks the key on your first message. Zooming in no longer shows a horizontal scrollbar in the chat input.
* **Close Console During Start or Stop:** The **Console** panel still opens automatically when an App starts or stops, and you can now **Close** it while the operation continues.
* **VENTUNO Q Flash Notice & Board Name Reset:** On a VENTUNO Q, **Install another OS version (flash)** in **Settings** reminds you to back up personal data first. After flashing a board, App Lab clears its cached custom board name so the reconnected board shows its actual default name. Restoring an edited board name in **Settings** also clears any previous validation error.
* **File Tree, Menus & App Names:** Renamed **Create new file** to **Create file** and targeted the App root after clearing the tree selection. Fixed WebKit ignoring the first press after a file-tree drag, and delegated App name validation to `arduino-app-cli`.
* **Custom Bricks, Account, Cloud Avatar & Flasher:** Creating a Custom Brick no longer shows a `"Couldn't open the file."` error notification, and the dialog is now titled **Create a custom Brick** (with **Rename custom Brick** and **Delete custom Brick**). Improved user details and Auth0 avatar handling in the Account screen, and showed the first letter of your name or email on `My Cloud`. Fixed the image-flashing tutorial link in the outdated-board dialog, hid **Remind me later** / **Exit** on R0 boards, prevented double-pressing **Start flashing** from starting two flashes, positioned the editor `+` tab menu below its button, and improved the contrast of the selected board in the status bar.

### Release Information

App Lab updates automatically the next time you open it. All releases are available on [GitHub](https://github.com/arduino/arduino-app-lab/releases).
