---
title: Developer Overview
description: How the Arduino Cloud developer surface fits together — the REST management API vs. the device-connection libraries, and which to reach for.
tags: [Arduino Cloud, API, Developer]
author: Karl Söderby, Fabrizio Mirabito
---

"The API" for Arduino® Cloud actually covers two distinct things. Keeping them separate avoids the most common source of confusion — they use different protocols, different credentials, and run in different places.

| | REST API | Device-connection libraries |
|---|---|---|
| **Purpose** | CRUD + history on Devices/Things/Properties/Dashboards | Real-time property sync for a running device |
| **Protocol** | HTTPS | MQTT |
| **Used from** | Servers, scripts, CI, backends | The device itself (or a manual/generic virtual device) |
| **Auth** | OAuth2 client-credentials (API key) | Device ID + Secret Key, or cert + key |
| **Covered in** | [REST API & SDKs](/arduino-cloud/developer-tools/rest-api-sdks) | [Device & Client Libraries](/arduino-cloud/device-libraries/arduino-cpp) |

## Which Tool for Which Job

- **Administer the account** (create a Thing, provision a device, read history, bulk-tag devices): use the [REST API](/arduino-cloud/developer-tools/rest-api-sdks), an SDK, or [arduino-cloud-cli](/arduino-cloud/developer-tools/cli-install-credentials).
- **Connect a running device** and exchange live variable values: use the [device library](/arduino-cloud/device-libraries/arduino-cpp) for your language.
- **Work through an AI assistant** (describe a project, build dashboards, query history in natural language): connect your AI client to the [Arduino Cloud MCP server](/arduino-cloud/developer-tools/mcp-overview).
- **Script repeatable terminal operations** (CI/CD, mass OTA): the [CLI](/arduino-cloud/developer-tools/cli-install-credentials) wraps the common REST operations. Anything the CLI doesn't expose yet (e.g. raw history/Series queries) needs a direct REST call.

<Alert type="warning">

Naming gotcha: `arduino-iot-js` (MQTT, device-side) and `@arduino/arduino-iot-client` (REST, server-side) are two completely different npm packages with similar names — the same pattern applies in Python® (`arduino-iot-cloud` vs. `arduino-iot-client`). Double-check which one a task actually needs before installing.

</Alert>

## Compatibility Policy

The REST API is versioned per resource group (for example Devices and Things are at v2, Dashboards at v3), and the generated SDKs track the same OpenAPI spec. Versions change over time, so check exact method and field names against the [generated client repos](/arduino-cloud/developer-tools/rest-api-sdks) or the [API reference](https://docs.arduino.cc/cloud-api/) rather than assuming a field hasn't moved. Use the latest version of the official clients to stay aligned with the API.

## Related Articles

- [REST API & SDKs](/arduino-cloud/developer-tools/rest-api-sdks)
- [Device & Client Libraries](/arduino-cloud/device-libraries/arduino-cpp)
- [CLI: Install & Credentials](/arduino-cloud/developer-tools/cli-install-credentials)
- [CLI Commands](/arduino-cloud/developer-tools/cli-commands)
- [MCP: Overview](/arduino-cloud/developer-tools/mcp-overview)
