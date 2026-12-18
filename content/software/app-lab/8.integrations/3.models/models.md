---
title: AI Models in Arduino App Lab
overwriteSidebar: AI Models
description: Learn how to download and select AI models for your Bricks, train custom models on Edge Impulse, add models from Hugging Face, and browse the model catalog of Arduino App Lab.
author: Arduino
tags: [App Lab, AI, Models, Machine Learning]
difficulty: beginner
---

AI-powered Bricks, such as **Video Object Detection** or **Large Language Model - Text**, run an AI model on your board. App Lab provides a catalog of ready-to-use models for each Brick, and you can add your own models from Edge Impulse or Hugging Face.

## Use a Model with a Brick

Each AI Brick has an **AI models** tab listing all compatible models in a table (**Select model** in the editor, **Available models** in Bricks Manager), with columns for **Model**, **Runtime**, **Publisher**, **Source**, and **Size**.

- Built-in catalog models work without signing in and install directly to your board.
- Custom models you connect through **Add model** (from Edge Impulse Studio or Hugging Face) appear in the same table.

To download and select a model:

1. Open an editable App that includes an AI Brick:
   - **From scratch:** [Create a new App](../../apps/manage-apps/#create-a-new-app) and [add an AI Brick](../../bricks/use-bricks/#add-a-brick-from-the-catalog) from the **Bricks** panel in the Editor sidebar.
   - **From an example or Inspiration:** Open it and select **Copy and edit App** first. Built-in examples and installed [App releases](../../apps/manage-apps/#install-an-app-release) are read-only and lock model selection.
2. Under **Bricks** in the Editor sidebar, select the Brick to open its detail view, then select the **AI models** tab.
3. Select the **Model card** info icon on any row to inspect its **Description**, **Publisher**, **Source**, **Runtime**, **Acceleration** (such as **NPU**), **Image resolution**, **Impulse**, and **Size**, or to open its page on Edge Impulse, Hugging Face, Qualcomm AI Hub, or GitHub.
4. Select the download button on a row to install the model on your board.
5. Select the installed model's radio button (or row) to mark it **In use**. To remove a downloaded model from the board, open **Model options** on its row and select **Uninstall**.

<Alert type="info">

**Note:** Models are stored on the board and shared between Apps. They can take up a lot of storage, so check **Disk storage** in [Settings](../../configure/settings/#device-details) before downloading large models.

</Alert>

## Add Your Own Models

In the **AI models** tab, select **Add model** to add models that are not in the built-in catalog:

- **Train new AI model**: Connect your Edge Impulse Studio account and train a model on your own data for vision, audio, and sensor Bricks. See [Train Models on Edge Impulse](#train-models-on-edge-impulse).
- **Add model from Hugging Face**: Download a language model for the **Large Language Model - Text** Brick. See [Add Models from Hugging Face](#add-models-from-hugging-face).

The options shown depend on the Brick.

## Train Models on Edge Impulse

You can train a custom model in **Edge Impulse Studio** for vision, audio, or sensor Bricks and install it on your board from Arduino App Lab.

### Connect to Edge Impulse Studio

1. Open an editable App with a compatible AI Brick. [Create a new App](../../apps/manage-apps/#create-a-new-app) and [add an AI Brick](../../bricks/use-bricks/#add-a-brick-from-the-catalog) such as **Video Object Detection**, or open an example and select **Copy and edit App**.
2. In the **Bricks** section of the Editor sidebar, select the Brick to open its tab in the Editor.
3. Select the **AI models** tab.
4. Select **Add model**, then select **Train new AI model**.
   ![Navigating to Train new AI model in the AI models tab](../../assets/playwright/bricks/video-object-detection-train-model-hl.png)
5. Follow the **Train your AI Model with Edge Impulse Studio** prompts to sign in and connect Edge Impulse Studio. Select **Start to train your AI Model** to open Edge Impulse Studio in your browser.

### Prepare Your Edge Impulse Project

Arduino App Lab lists Edge Impulse projects that target a supported board and match the selected Brick:

- **Target device:** When you create a project from Arduino App Lab, it sets the target device to your board automatically. For an existing project, open **Target** in the top-right corner of Edge Impulse Studio. Select your board (for example `Arduino UNO Q (Qualcomm QRB2210)`) and select **Save**. Edge Impulse uses this setting to estimate inference time and memory usage for your board.
- **Project type:** Arduino App Lab filters projects by the project type Edge Impulse assigns from your data and learning block:

<!-- app-lab-edge-impulse table start -->
| Edge Impulse project type | Compatible Bricks |
| :--- | :--- |
| Object detection | Object Detection, Video Object Detection, Video Object Tracking |
| Images (classification) | Image Classification, Video Image Classification |
| Images (visual anomaly detection) | Visual Anomaly Detection |
| Audio | Audio Classification |
| Keyword spotting | Audio Classification, Keyword Spotting |
| Accelerometer | Motion detection, Vibration Anomaly detection |
<!-- app-lab-edge-impulse table end -->

Newly created projects without a learning block appear in the table marked **Missing impulse** until you train an impulse in Edge Impulse Studio.

For step-by-step training instructions, see the [Edge Impulse guide for Arduino App Lab](https://docs.edgeimpulse.com/hardware/deployments/run-arduino-app-lab) or the [Custom AI Models for Arduino App Lab](/tutorials/uno-q/custom-ai-models/) tutorial for the Arduino UNO Q.

### Install and Update Your Model

Once you have trained an impulse in Edge Impulse Studio:

1. Return to the Brick's **AI models** tab in App Lab. Your compatible Edge Impulse projects appear in the model table.
2. If your project has multiple impulses, choose one from the **Impulse** selector in the model's row.
3. Select the download button on the row. App Lab builds the model in Edge Impulse Studio, installs it on your board, and marks it **In use**.

App Lab records the selected model in `app.yaml`, and [App releases](../../apps/manage-apps/#create-an-app-release) bundle custom models trained in your Edge Impulse projects. If you retrain the impulse later, select **Update** on the model's row to install the updated version. Use the Brick's Python API as usual, matching the class labels defined in your Edge Impulse project.

## Add Models from Hugging Face

You can download an existing language model from [Hugging Face](https://huggingface.co/models) and use it with the **Large Language Model - Text** Brick, without training one.

<Alert type="note">

**Important:** This feature is only available for the **Large Language Model - Text** Brick (`arduino:llm`).

</Alert>

To add a model:

1. Ensure your App includes the **Large Language Model - Text** Brick.
2. Select the Brick in the **Bricks** section of the editor sidebar and open the **AI models** tab.
3. Select **Add model**, then select **Add model from Hugging Face**.
   ![The Add model from Hugging Face option in the AI models tab](../../assets/playwright/bricks/llm-ai-models-hugging-face-hl.png)
4. Enter the model ID in the format `owner/model-name` (e.g., `unsloth/Qwen3.5-0.8B-GGUF`), or paste the full URL of the model page. You can also paste the URL of a specific `.gguf` file from the **Files and versions** tab of the model repository.
   ![The Add model dialog](../../assets/playwright/bricks/hugging-face-add-model-dialog.png)
5. Click **Download model**. App Lab checks that the model is compatible, selects a suitable quantization if the repository contains several, downloads the model to your board, and selects it for the Brick.

<Alert type="success">

**Tip:** To find a model ID, open the model on [huggingface.co/models](https://huggingface.co/models) and click the copy icon next to the model name at the top of the page.

</Alert>

Models must be in the GGUF format used by llama.cpp. Choose a model that fits your board's memory: the built-in language models for the UNO Q have about 1 billion parameters or fewer. App Lab checks that the board has enough free storage before downloading.

You can also install Hugging Face models from the board's terminal with [`arduino-app-cli model install`](../../cli/commands/#model-install), using a llama.cpp ID with a quantization, such as `llamacpp:unsloth/Qwen3.5-0.8B-GGUF:Q4_K_M`, or the repository alone, such as `unsloth/Qwen3.5-0.8B-GGUF`, to let the board choose the quantization. Models installed this way are available to **Large Language Model - Text** (`arduino:llm`) and **Decision Model** (`arduino:decision_model`); models that include a multimodal projection (`mmproj`) file are also available to **Large Language Model - Vision** (`arduino:vlm`) and **Large Language Model - Multimodal** (`arduino:multimodal_llm`).

## Manage Models from the Terminal

On the board, use the `model` commands of the [Arduino App CLI](../../cli/cli/):

```bash
# List the models available for your board
arduino-app-cli model list

# Install a model from the catalog, by ID
arduino-app-cli model install <model_id>

# Delete a model you no longer need
arduino-app-cli model delete <model_id>
```

## Model Catalog

The following tables list the models App Lab offers, grouped by capability. Some come pre-installed on the board; the others are downloaded when you select **Download** or run an App that uses them. The **Boards** column shows the boards each model runs on: models marked **Unrestricted** run on every supported board, and VENTUNO Q versions are optimized for its NPU.

<!-- app-lab-models table start -->
### Vision

Camera-in models: detection, classification and anomaly spotting over image or video streams.

| Model | Boards | Description | Source |
| :--- | :--- | :--- | :--- |
| Concrete crack anomaly detection | UNO Q | Anomaly detection model to identify cracks in concrete structures. | [Edge Impulse](https://studio.edgeimpulse.com/public/800941/live) |
| Concrete crack anomaly detection - High resolution | VENTUNO Q | Anomaly detection model to identify cracks in concrete structures with higher resolution input images for improved accuracy. This version of the model is optimized for NPU acceleration on supported devices, providing faster inference times while maintaining accuracy. | [Edge Impulse](https://studio.edgeimpulse.com/public/906179/live) |
| Desk Items Detector | Unrestricted | A tiny computer vision model optimized for real-time detection of common objects found in a desk or office environment. | [Edge Impulse](https://studio.edgeimpulse.com/public/995296/live) |
| EasyOCR | VENTUNO Q | EasyOCR is a machine learning model that detects and recognizes text in images. This version is based on the English recognizer. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/easyocr) |
| General purpose image classification | Unrestricted | General purpose image classification model based on MobileNetV2. This model is trained on the ImageNet dataset and can classify images into 1000 categories. | [Edge Impulse](https://studio.edgeimpulse.com/public/708500/live) |
| General purpose object classification - EfficientNet-B4 | VENTUNO Q | EfficientNetB4 is a machine learning model that can classify images from the Imagenet dataset. It can also be used as a backbone in building more complex models for specific use cases. This version of the model is optimized for NPU acceleration on supported devices, providing faster inference times while maintaining accuracy. | [Edge Impulse](https://studio.edgeimpulse.com/public/948887/live) |
| General purpose object detection - YoloX medium | VENTUNO Q | General purpose object detection model based on YoloX-Medium. This model is trained on the COCO dataset and can detect 80 different object classes. This version of the model is optimized for NPU acceleration on supported devices, providing faster inference times while maintaining accuracy. | [Edge Impulse](https://studio.edgeimpulse.com/public/1165499/live) |
| General purpose object detection - YoloX nano | UNO Q | General purpose object detection model based on YoloX-Nano. This model is trained on the COCO dataset and can detect 80 different object classes. | [Edge Impulse](https://studio.edgeimpulse.com/public/717280/live) |
| General purpose object detection - YoloX nano | VENTUNO Q | General purpose object detection model based on YoloX-Nano. This model is trained on the COCO dataset and can detect 80 different object classes. This version of the model is optimized for NPU acceleration on supported devices, providing faster inference times while maintaining accuracy. | [Edge Impulse](https://studio.edgeimpulse.com/public/717280/live) |
| General purpose object detection - YoloX small | VENTUNO Q | General purpose object detection model based on YoloX-Small. This model is trained on the COCO dataset and can detect 80 different object classes. This version of the model is optimized for NPU acceleration on supported devices, providing faster inference times while maintaining accuracy. | [Edge Impulse](https://studio.edgeimpulse.com/public/1014102/live) |
| General purpose object tracker - YoloX medium | VENTUNO Q | General purpose object tracking model based on YoloX-Medium. This model is trained on the COCO dataset and can detect 80 different object classes. This version of the model is optimized for NPU acceleration on supported devices, providing faster inference times while maintaining accuracy. | [Edge Impulse](https://studio.edgeimpulse.com/public/1165594/live) |
| General purpose object tracker - YoloX small | VENTUNO Q | General purpose object tracking model based on YoloX-Small. This model is trained on the COCO dataset and can detect 80 different object classes. This version of the model is optimized for NPU acceleration on supported devices, providing faster inference times while maintaining accuracy. | [Edge Impulse](https://studio.edgeimpulse.com/public/1141365/live) |
| Hand gestures | Unrestricted | A lightweight vision model that detects four hand gestures: neutral fist, open hand (five), V-sign (peace), and thumbs-up (good). | [Edge Impulse](https://studio.edgeimpulse.com/public/842271/live) |
| Lightweight-Face-Detection | UNO Q | A small and accurate model for detecting bounding boxes for faces in images. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/face_det_lite) |
| Lightweight-Face-Detection | VENTUNO Q | A small and accurate model for detecting bounding boxes for faces in images. This version of the model is optimized for NPU acceleration on supported devices, providing faster inference times while maintaining accuracy. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/face_det_lite) |
| MediaPipe Hand-Gesture Recognition | Unrestricted | The MediaPipe Gesture Recognizer is a real-time machine learning pipeline that detects hands, predicts 21 hand landmarks, determines handedness (left/right), and classifies gestures from a predefined set. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/mediapipe_hand_gesture) |
| Person classification | Unrestricted | Person classification model based on WakeVision dataset. This model is trained to classify images into two categories: person and not-person. | [Edge Impulse](https://studio.edgeimpulse.com/public/755016/live) |
| PoseNet MobileNet Pose Estimation | Unrestricted | PoseNet performs real-time multi-person pose estimation, detecting up to 10 people per frame and locating 17 body keypoints (nose, eyes, ears, shoulders, elbows, wrists, hips, knees, ankles) for each person. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/posenet_mobilenet) |

### Audio & speech

Microphone-in models: wake words, sound classification, transcription and synthesis.

| Model | Boards | Description | Source |
| :--- | :--- | :--- | :--- |
| Glass breaking classifier | Unrestricted | A glass breaking classifier model to detect glass breaking sounds in audio recordings | [Edge Impulse](https://studio.edgeimpulse.com/public/749446/live) |
| Keyword spotting - Hey Arduino! | Unrestricted | A keyword-spotting model to detect the 'Hey Arduino!' in audio streams. | [Edge Impulse](https://studio.edgeimpulse.com/studio/757509/live) |
| Melo TTS (Chinese) | VENTUNO Q | MeloTTS is a high-quality multi-lingual text-to-speech library - Chinese version. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/melotts_zh) |
| Melo TTS (English) | VENTUNO Q | MeloTTS is a high-quality multi-lingual text-to-speech library - English version. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/melotts_en) |
| Melo TTS (Spanish) | VENTUNO Q | MeloTTS is a high-quality multi-lingual text-to-speech library - Spanish version. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/melotts_es) |
| Piper TTS (English) | VENTUNO Q | Piper is a high-quality multi-lingual text-to-speech library - English version. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/pipertts_en) |
| Piper TTS (German) | VENTUNO Q | Piper is a high-quality multi-lingual text-to-speech library - German version. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/pipertts_de) |
| Piper TTS (Italian) | VENTUNO Q | Piper is a high-quality multi-lingual text-to-speech library - Italian version. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/pipertts_it) |
| Whisper Base | VENTUNO Q | Whisper ASR (Base - 74M parameters) model is a state-of-the-art system designed for transcribing spoken language into written text. This model is based on the transformer architecture and has been optimized for edge inference by replacing Multi-Head Attention (MHA) with Single-Head Attention (SHA) and linear layers with convolutional (conv) layers. It exhibits robust performance in realistic, noisy environments, making it highly reliable for real-world applications. Specifically, it excels in long-form transcription, capable of accurately transcribing audio clips up to 30 seconds long. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/whisper_base) |
| Whisper Medium (quantized) | VENTUNO Q | Whisper ASR (Medium - 769M parameters) model is a state-of-the-art system designed for transcribing spoken language into written text. This model is based on the transformer architecture and has been optimized for edge inference by replacing Multi-Head Attention (MHA) with Single-Head Attention (SHA) and linear layers with convolutional (conv) layers. It exhibits robust performance in realistic, noisy environments, making it highly reliable for real-world applications. Specifically, it excels in long-form transcription, capable of accurately transcribing audio clips up to 30 seconds long. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/whisper_medium_quantized) |
| Whisper Small (quantized) | VENTUNO Q | Whisper ASR (Small - 244M parameters) model is a state-of-the-art system designed for transcribing spoken language into written text. This model is based on the transformer architecture and has been optimized for edge inference by replacing Multi-Head Attention (MHA) with Single-Head Attention (SHA) and linear layers with convolutional (conv) layers. It exhibits robust performance in realistic, noisy environments, making it highly reliable for real-world applications. Specifically, it excels in long-form transcription, capable of accurately transcribing audio clips up to 30 seconds long. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/whisper_small_quantized) |

### Language

Generative models running on-device through Genie or llama.cpp.

| Model | Boards | Description | Source |
| :--- | :--- | :--- | :--- |
| Gemma 3 1B | VENTUNO Q, UNO Q | Gemma 3 1B is an efficient AI model developed by Google DeepMind. | [Hugging Face](https://huggingface.co/unsloth/gemma-3-1b-it-GGUF) |
| Gemma 4 E2B | VENTUNO Q | Gemma 4 E2B is an efficient, open AI model developed by Google DeepMind. Activating an effective two billion parameters, it is engineered specifically for mobile and edge devices. It's optimized for offline agentic workflows. | [Hugging Face](https://huggingface.co/google/gemma-4-E2B-it-qat-q4_0-gguf) |
| Gemma 4 E2B Multimodal | VENTUNO Q | Gemma 4 E2B is an efficient, open AI model developed by Google DeepMind. Activating an effective two billion parameters, it is engineered specifically for mobile and edge devices. It understands text, images and audio. | [Hugging Face](https://huggingface.co/google/gemma-4-E2B-it-qat-q4_0-gguf) |
| Gemma 4 E4B | VENTUNO Q | Gemma 4 E4B is an efficient, open AI model developed by Google DeepMind. Activating an effective four billion parameters, it is engineered specifically for mobile and edge devices. It's optimized for offline agentic workflows. | [Hugging Face](https://huggingface.co/google/gemma-4-E4B-it-qat-q4_0-gguf) |
| Gemma 4 E4B Multimodal | VENTUNO Q | Gemma 4 E4B is an efficient, open AI model developed by Google DeepMind. Activating an effective four billion parameters, it is engineered specifically for mobile and edge devices. It understands text, images and audio. | [Hugging Face](https://huggingface.co/google/gemma-4-E4B-it-qat-q4_0-gguf) |
| MiniCPM5 2B | VENTUNO Q | MiniCPM5 2B is a dense two billion parameter language model developed by OpenBMB, built for on-device and resource-constrained deployment. It supports English and Chinese and is strong at coding, mathematics, long-context understanding and tool use. | [Hugging Face](https://huggingface.co/openbmb/MiniCPM5-2B-GGUF) |
| Qwen 2.5-VL-7B VLM | VENTUNO Q | Qwen2.5-VL 7B is a multimodal vision-language model with 7 billion parameters that can process both images and text, enabling visual question answering, image description, and other vision-language tasks. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/qwen2_5_vl_7b_instruct) |
| Qwen 3-4B Instruct | VENTUNO Q | The Qwen3-4B is a state-of-the-art multilingual base language model with 4 billion parameters, excelling in language understanding, generation, coding, and mathematics. This version of the model has been tuned as instruct model, optimized for following human instructions and providing detailed responses.  It is ideal for applications such as chatbots, virtual assistants, and any use case that benefits from a more conversational and responsive AI. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/qwen3_4b_instruct_2507) |
| Qwen 3-VL-4B VLM | VENTUNO Q | Qwen3-VL 4B is a vision-language model from Alibaba Cloud capable of understanding both text and images for multimodal reasoning tasks such as visual question answering and image captioning. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/qwen3_vl_4b_instruct) |
| Qwen 3-VL-8B VLM | VENTUNO Q | Qwen3-VL 8B is a vision-language model from Alibaba Cloud capable of understanding both text and images for multimodal reasoning tasks such as visual question answering and image captioning. | [Qualcomm AI Hub](https://aihub.qualcomm.com/models/qwen3_vl_8b_instruct) |
| Qwen 3.5 0.8B | VENTUNO Q, UNO Q | Qwen 3.5 0.8B is a compact yet powerful language model developed by Alibaba, designed to deliver efficient performance on edge devices. With 0.8 billion parameters, it strikes a balance between capability and resource efficiency, making it ideal for applications that require natural language understanding and generation in constrained environments. | [Hugging Face](https://huggingface.co/unsloth/Qwen3.5-0.8B-GGUF) |
| Qwen 3.5 0.8B VLM | VENTUNO Q, UNO Q | Qwen 3.5 0.8B is a compact yet powerful language model developed by Alibaba, designed to deliver efficient performance on edge devices. With 0.8 billion parameters, it strikes a balance between capability and resource efficiency, making it ideal for applications that require natural language understanding and generation in constrained environments. | [Hugging Face](https://huggingface.co/unsloth/Qwen3.5-0.8B-GGUF) |
| Qwen 3.5 4B | VENTUNO Q | Qwen 3.5 4B is a language model developed by Alibaba, designed to deliver efficient performance on edge devices. With four billion parameters, it is a hybrid model in which only one layer in four keeps an attention cache, so long conversations need little extra memory. | [Hugging Face](https://huggingface.co/unsloth/Qwen3.5-4B-GGUF) |
| Qwen 3.5 4B VLM | VENTUNO Q | Qwen 3.5 4B is a language model developed by Alibaba, designed to deliver efficient performance on edge devices. With four billion parameters, it is a hybrid model in which only one layer in four keeps an attention cache, so long conversations need little extra memory. It understands text and images. | [Hugging Face](https://huggingface.co/unsloth/Qwen3.5-4B-GGUF) |
| SmolVLM2-500M-Video-Instruct | UNO Q | SmolVLM2 500M Video Instruct is a compact vision-language model developed by Hugging Face. With 500 million parameters, it understands images and short video clips alongside text, making it suitable for visual question answering, image captioning and scene description directly on edge devices. | [Hugging Face](https://huggingface.co/ggml-org/SmolVLM2-500M-Video-Instruct-GGUF) |
| vLLM-SR d3-edge | VENTUNO Q, UNO Q | d3-edge is a 0.6 billion parameter decision model (Decision 3.0 by vLLM Semantic Router, built on Qwen3.5) for the Decision Model brick. Instead of generating text, it answers typed questions about a state - a choice among options, a score on a scale, or a yes/no - with a probability for every answer. It supports up to 255 options per question. | [Hugging Face](https://huggingface.co/ggml-org/vllm-d3-edge-GGUF) |
| vLLM-SR d3-edge Multimodal | Unrestricted | d3-edge is a 0.6 billion parameter decision model (Decision 3.0 by vLLM Semantic Router, built on Qwen3.5) for the Decision Model brick. Instead of generating text, it answers typed questions about a state - a choice among options, a score on a scale, or a yes/no - with a probability for every answer. It supports up to 255 options per question. | [Hugging Face](https://huggingface.co/ggml-org/vllm-d3-edge-GGUF) |
| vLLM-SR d3-lite | VENTUNO Q | d3-lite is a 0.8 billion parameter decision model (Decision 3.0 by vLLM Semantic Router, built on Qwen3.5) for the Decision Model brick. Instead of generating text, it answers typed questions about a state - a choice among options, a score on a scale, or a yes/no - with a probability for every answer. It supports up to 255 options per question and is more accurate than d3-edge. | [Hugging Face](https://huggingface.co/ggml-org/vllm-d3-lite-GGUF) |
| vLLM-SR d3-lite Multimodal | VENTUNO Q | d3-lite is a 0.8 billion parameter decision model (Decision 3.0 by vLLM Semantic Router, built on Qwen3.5) for the Decision Model brick. Instead of generating text, it answers typed questions about a state - a choice among options, a score on a scale, or a yes/no - with a probability for every answer. It supports up to 255 options per question and is more accurate than d3-edge. | [Hugging Face](https://huggingface.co/ggml-org/vllm-d3-lite-GGUF) |
| vLLM-SR d3-nano | VENTUNO Q | d3-nano is a 2.4 billion parameter decision model (Decision 3.0 by vLLM Semantic Router, built on Qwen3.5) for the Decision Model brick. Instead of generating text, it answers typed questions about a state - a choice among options, a score on a scale, or a yes/no - with a probability for every answer. It supports up to 255 options per question and is more accurate than d3-lite. | [Hugging Face](https://huggingface.co/ggml-org/vllm-d3-nano-GGUF) |
| vLLM-SR d3-nano Multimodal | VENTUNO Q | d3-nano is a 2.4 billion parameter decision model (Decision 3.0 by vLLM Semantic Router, built on Qwen3.5) for the Decision Model brick. Instead of generating text, it answers typed questions about a state - a choice among options, a score on a scale, or a yes/no - with a probability for every answer. It supports up to 255 options per question and is more accurate than d3-lite. | [Hugging Face](https://huggingface.co/ggml-org/vllm-d3-nano-GGUF) |

### Sensor

Models over accelerometer and vibration data, no camera or microphone required.

| Model | Boards | Description | Source |
| :--- | :--- | :--- | :--- |
| Continuous motion detection | Unrestricted | A motion detection model designed to identify up/down, wave, and snake movements evalauting accelerometer data. | [Edge Impulse](https://studio.edgeimpulse.com/public/734960/live) |
| Fan anomaly detection | Unrestricted | An anomaly detection model designed to identify anomalies in fan operation. | [Edge Impulse](https://studio.edgeimpulse.com/public/774707/live) |
<!-- app-lab-models table end -->
