---
title: 'MCP: Overview'
description: Connect your AI assistant to Arduino Cloud with the MCP server, and manage Things, variables, dashboards, and alerts, and explore your device data through natural language.
tags: [Arduino Cloud, MCP, AI, Developer]
author: Karl Söderby
---

<Alert type="note">

Please note that Arduino Cloud MCP is currently in public preview and is considered an experimental feature.

</Alert>

The Arduino® Cloud Model Context Protocol (MCP) server connects your AI assistant to your Arduino Cloud account. Describe what you want to build or inspect, and your assistant can use Cloud tools to create Things and variables, build dashboards, manage alerts, and retrieve device data.

MCP is a standard that lets AI applications access external tools and information. Arduino hosts this server remotely, so you connect your client to a URL and sign in with your Arduino account. Your assistant selects the tools needed for your request; you do not need to write API calls or know resource IDs.

## What You Can Do

Use Arduino Cloud MCP to:

- Turn an IoT project description into Things, variables, and dashboards with linked widgets.
- Add or update dozens of variables at once, or build and edit dashboards with many widgets.
- Check device connectivity and retrieve the latest reported variable values.
- Explore historical readings with your assistant to identify trends, compare periods, and investigate unusual values.
- Create notifications for device connectivity changes or supported variable changes.
- Work in your personal space or a shared Space using your existing permissions.

## Installation and Configuration

See [MCP: Installation](/arduino-cloud/developer-tools/mcp-installation) to connect your AI client to Arduino Cloud.

## Example Workflows

### Set Up a Project From a Description

Describe your sensors, controls, dashboard needs, and timezone:

```
In my personal space, set up a greenhouse project called Greenhouse Monitor in the Europe/Rome timezone. Create read-only temperature and humidity variables and read-write fanEnabled and targetTemperature variables. Create a dashboard with gauges for the readings, a fan switch, a target-temperature slider, and a temperature chart.
```

The assistant can create the Thing, its variables, and a dashboard with linked widgets. Open the returned dashboard link to review its appearance.

Every new Thing needs a timezone, because the board uses it to decide when scheduled actions run. Use a timezone name such as `Europe/Rome`; `UTC` and bare offsets such as `+01:00` are not accepted. If your request does not include a timezone, the assistant asks for one.

<Alert type="note">

This prepares the Cloud configuration only. Register your hardware through Arduino Cloud or the [Arduino Cloud CLI](/arduino-cloud/developer-tools/cli-commands#devices), associate it with the Thing, and prepare and upload the device sketch to read sensors and respond to control variables. The MCP tools can update existing device metadata and associate devices with Things, but do not register or delete devices, wire hardware, or upload firmware.

</Alert>

### Add or Edit Many Variables

Provide a naming pattern or a list of the desired changes:

```
Add 40 read-only numeric variables named temperature01 through temperature40 to the existing Factory Sensors Thing. Show me the proposed types and update settings first, then apply the changes and summarize the result.
```

```
In Factory Sensors, change the update settings for those 40 temperature variables to publish every 60 seconds. Keep their names and types.
```

The assistant can split large requests into multiple calls. Each call allows at most **25 Cloud writes**; each variable created, changed, or deleted and each tag set or removed counts toward that budget. A call that exceeds the budget is rejected before it writes anything. Creating a new Thing with its initial variables and tags counts as one write, while [Cloud plan limits](/arduino-cloud/spaces-plans-account/plans-limits-quotas) still apply.

<Alert type="warning">

A workflow spanning multiple calls can finish only partly if a later call fails. Ask for a summary of completed and remaining changes before continuing.

</Alert>

### Build or Update a Large Dashboard

```
Add a Value widget for each of the 40 temperature variables in Factory Sensors to the Factory Overview dashboard. Preserve the existing widgets, use a consistent grid layout, and return the dashboard link.
```

```
Rename those 40 widgets to show their sensor numbers and arrange them in rows of four.
```

Widgets added to an existing dashboard preserve its other widgets. Multiple widget edits can be validated together and saved in one dashboard update; an invalid entry prevents that update from being applied.

The assistant must choose widget types compatible with their linked variables. New widgets without a specified position are placed below existing ones; on a dashboard with several [pages](/arduino-cloud/dashboards/dashboard-pages), new widgets go on the first page. Layout overlaps are not detected automatically, so review the dashboard in Arduino Cloud.

### Analyze Historical Data

```
Analyze Greenhouse Monitor's temperature and humidity over the last seven days. Summarize the daily trends and identify unusual periods. Explain the aggregation used and any gaps in the available readings.
```

```
Investigate the temperature spike yesterday between 14:00 and 14:30 in Europe/Berlin. Retrieve the individual readings for that window and compare them with the surrounding period.
```

The MCP server retrieves historical data; your AI assistant interprets it. By default, the server groups readings into time buckets and adjusts the resolution to return approximately **200 points** shared across the requested variables. For example, three variables receive about 66 points each. Numeric values use averages by default; switches indicate whether any reading in a bucket was on. You can request minimums, maximums, counts, sums, or other supported aggregations when useful.

For investigating a short event, request raw readings. Raw requests cover at most seven days and are also limited by the point budget. If truncated, the response keeps the most recent readings and omits the earliest ones. Use a smaller window to examine the omitted period.

Historical queries support up to ten variables from one Thing per call. Aggregated buckets cannot be wider than one day, limiting a single query to approximately 200 days for one variable or 20 days for ten variables, subject to your plan's data retention. No readings are available for periods outside the stored history.

<Alert type="info">

Aggregated data can hide brief spikes. Check an assistant's interpretation against the readings, for example with a [historical data export](/arduino-cloud/things-data/historical-data-export).

</Alert>

### Check Devices and Set Up Alerts

```
In the Greenhouse Team Space, list offline devices and show the last reported readings from their Things.
```

```
Create an email notification to me when the greenhouse device has been offline for more than five minutes.
```

[Triggers](/arduino-cloud/automations/triggers-and-alerts) can watch device connections and disconnections, with separate delays for online and offline notifications. Variable-based triggers watch one on/off (`STATUS`) or text (`CHARSTRING`) variable and fire when its value changes; numeric variables cannot be watched.

Notifications can use email or push actions. In a shared Space, recipients must be members of that Space. When replacing notification actions, specify every recipient you want to retain.

## Related Articles

- [MCP: Installation](/arduino-cloud/developer-tools/mcp-installation)
- [MCP: Tools Reference](/arduino-cloud/developer-tools/mcp-tools-reference)
- [Developer Overview](/arduino-cloud/developer-tools/developer-overview)
