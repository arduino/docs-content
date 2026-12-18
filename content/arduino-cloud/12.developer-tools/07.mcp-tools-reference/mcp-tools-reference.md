---
title: 'MCP: Tools Reference'
description: The tools the Arduino Cloud MCP server exposes to your AI assistant, grouped by resource, plus guidance on hardware commands and deletions.
tags: [Arduino Cloud, MCP, AI, Developer]
author: Karl Söderby
---

<Alert type="note">

Please note that Arduino Cloud MCP is currently in public preview and is considered an experimental feature.

</Alert>

A tool is an operation your AI assistant can run on your behalf through the Arduino® Cloud MCP server. You normally use natural-language requests; the names below help you understand the actions shown by your client's approval interface. Tool availability can vary by client or session.

The **Essentials** column shows which tools are available when you connect with the reduced tool set, `https://api2.arduino.cc/mcp?tools=essentials`. This set is intended for smaller models that work better with fewer tools. It covers reading devices, Things, and variable values, reading history, and sending values to read-write variables. It does not include dashboards, alerts, Space listing, or creating and changing Things and devices. To work in a shared Space with the essentials set, give the assistant the Space ID, because it cannot look up a Space by name.

- [Devices, Things, and Spaces](#devices-things-and-spaces)
- [Current Values and History](#current-values-and-history)
- [Dashboards and Widgets](#dashboards-and-widgets)
- [Alerts and Notifications](#alerts-and-notifications)
- [Help and Reference](#help-and-reference)
- [Review Hardware Commands and Deletions](#review-hardware-commands-and-deletions)
- [Related Articles](#related-articles)

## Devices, Things, and Spaces

| Tool | Essentials | What it does for you |
|---|---|---|
| `list_organizations` | No | Lists the Spaces you can access and your roles in each. Can also list members to help select notification recipients. Member email addresses are not returned; minors are counted without being individually listed. |
| `list_devices` | Yes | Finds devices and their associated Things. Can include online or offline status when requested. |
| `manage_device` | No | Updates an existing device's name, board identifier, serial number, connection type, or tags. It does not create or delete devices. Replacing tags replaces the entire tag set. |
| `list_things` | Yes | Finds Things and their attached devices, with optional variable details and last reported values. Things can exist without an attached device. |
| `get_thing_properties` | Yes | Shows a Thing's variables, their configuration, and their last known values. "Properties" is the API term for Cloud variables. |
| `manage_thing` | No | Creates, clones, updates, or deletes Things and manages their variables. A new Thing needs a timezone name such as `Europe/Rome`; `UTC` and bare offsets are not accepted. A clone copies variables, timezone, webhook settings, tags, and the sketch when present, but has no attached device. Replacing tags replaces the entire tag set. |

## Current Values and History

| Tool | Essentials | What it does for you |
|---|---|---|
| `get_property_last_value` | Yes | Retrieves the last known value of selected variables in a Thing. A last known value may be older than the current time, particularly if the device is offline. |
| `get_property_history` | Yes | Retrieves historical readings from a Thing for trends or investigation, with aggregation or raw readings. Resolution, query windows, and completeness follow the limits described in [Analyze Historical Data](/arduino-cloud/developer-tools/mcp-overview#analyze-historical-data). |
| `set_variable_values` | Yes | Sends values to read-write variables, such as a switch or target temperature. Accepts numeric, boolean, and text values within the variable's configured limits; structured values such as colors, locations, and schedules are not supported. Commands can affect physical hardware; see [Review Hardware Commands and Deletions](#review-hardware-commands-and-deletions). |

## Dashboards and Widgets

| Tool | Essentials | What it does for you |
|---|---|---|
| `list_dashboards` | No | Lists dashboards and can include their pages, widgets, and variable links for review or editing. |
| `manage_dashboard` | No | Creates a dashboard, optionally with its initial widgets, renames it, or deletes it. Creation returns a link you can open. It cannot move a dashboard between Spaces. |
| `manage_widget` | No | Adds, edits, deletes, or changes variable links for widgets on an existing dashboard. Supports multiple edits in one update. Replacing widget options or variable links replaces the corresponding complete set; an empty variable list unlinks the widget. Advanced Chart, Advanced Map, and Image Map require the corresponding plan entitlement. |

## Alerts and Notifications

| Tool | Essentials | What it does for you |
|---|---|---|
| `list_triggers` | No | Lists configured alerts, whether they are active, what they watch, and their notification actions. |
| `manage_trigger` | No | Creates, updates, or deletes a notification trigger for changes to an on/off (`STATUS`) or text (`CHARSTRING`) variable, or for device connections and disconnections. Each trigger watches one source type. Replacing notification actions replaces all of them; updates recreate action IDs, so previous IDs should not be reused. An unrecognized recipient prevents the change from being applied. |

## Help and Reference

| Tool | Essentials | What it does for you |
|---|---|---|
| `describe_capabilities` | No | Explains the server's available tools and their current limits. Useful when you ask what the assistant can do or how a particular operation works. |
| `get_domain_reference` | No | Provides supported board identifiers and variable types so the assistant can choose valid settings. A board identifier, or FQBN, identifies the board used to build its sketch. |
| `get_api_spec` | No | Provides the [Arduino Cloud REST API](/arduino-cloud/developer-tools/rest-api-sdks) reference for API-related questions. Access to this reference does not add executable MCP operations for every documented endpoint, such as firmware uploads. |

## Review Hardware Commands and Deletions

Setting a read-write variable can switch a relay, start a motor, or otherwise affect real hardware. The assistant should name the target variable and value and obtain your confirmation before sending the command. Your client's approval interface and settings may differ.

Values sent together are delivered in a single message, but the device sketch determines how they are applied. An offline device cannot act on a command immediately and may receive the stored value after reconnecting. Reading a matching value back from Cloud does not prove that the hardware received or acted on it; check the device's behavior or an independent feedback reading.

<Alert type="warning">

Deleting a Thing, variable, dashboard, widget, or trigger takes effect immediately and cannot be undone through these MCP tools. Deleting a Thing also removes its variables, and widgets linked to those variables stop showing data. Delete operations check the resource's current name, but the server does not provide an additional confirmation dialog. Review the specific target and consequences before approving deletion.

</Alert>

Arduino Cloud data retrieved through MCP is shared with your chosen AI client to answer your requests. Use a client you trust and review its data-handling policies, especially when working in shared Spaces.

## Related Articles

- [MCP: Overview](/arduino-cloud/developer-tools/mcp-overview)
- [MCP: Installation](/arduino-cloud/developer-tools/mcp-installation)
