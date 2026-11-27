---
title: 'MCP: Installation'
description: Connect Claude, Claude Code, Codex CLI, VS Code with GitHub Copilot, or another MCP client to the Arduino Cloud MCP server, and sign in with your Arduino account.
tags: [Arduino Cloud, MCP, AI, Developer]
author: Karl Söderby
---

This page explains how to connect an AI client to the Arduino® Cloud MCP server, verify the connection, and fix common problems. For what you can do once connected, see [MCP: Overview](/arduino-cloud/developer-tools/mcp-overview).

## Before You Start

You need:

- An Arduino account with an Arduino Cloud plan that includes MCP, or membership of a Space (organization) whose plan includes it. Without one, every request is refused with `[FORBIDDEN]`.
- An AI client that supports remote (HTTP) MCP connections. The setup instructions below cover some clients.
- A browser to complete sign-in. For the CLI setups below, local port `8765` must be available for the authentication callback.

Install your chosen client before running its commands. For example, see the [Claude Code setup instructions](https://code.claude.com/docs/en/setup) or the [Codex CLI documentation](https://developers.openai.com/codex/cli).

<Alert type="info">

Your Cloud plan's resource limits, historical-data retention, API rate limits, and feature entitlements still apply. Connecting an assistant does not unlock additional Cloud features. Your AI client's subscription and usage limits are separate. See [Plans, Limits & Quotas](/arduino-cloud/spaces-plans-account/plans-limits-quotas).

</Alert>

## Authentication and Permissions

How access works:

- You sign in to your Arduino account in the browser, on `login.arduino.cc`; the client receives a token and renews it on its own.
- Every action runs with your permissions in each organization, based on your role in that organization. Organizations are called **Spaces** in the Arduino Cloud interface. You may have different permissions in different Spaces: permission to view or edit a resource in one Space does not grant that permission elsewhere. See [Members & Roles](/arduino-cloud/spaces-plans-account/members-roles).
- To work in a Space, tell the AI agent which one to use; otherwise it works in your personal space.
- The MCP server does not show its own confirmation before write actions, such as sending values to a board or deleting Things, dashboards, or triggers. Whether you are asked to approve a tool call depends on your AI client and its tool approval settings. Keep approval enabled for write actions, and review each request before you approve it.

## Connect Your Client

- [Generic MCP Client](#generic-mcp-client)
- [Claude (Web, Desktop, Mobile)](#claude-web-desktop-mobile)
- [Claude Code](#claude-code)
- [Codex CLI](#codex-cli)
- [VS Code With GitHub Copilot](#vs-code-with-github-copilot)

### Generic MCP Client

Clients may offer an **Add custom connector**, **Add MCP server**, or similar option. Compatibility requires remote Streamable HTTP support, OAuth, and a callback URL accepted by the Arduino OAuth application.

Use these connection details when configuring a custom remote server:

| Setting | Value |
|---|---|
| Server name | `arduino-cloud` |
| Server URL | `https://api2.arduino.cc/mcp` |
| URL with fewer tools, for small models ([which tools](/arduino-cloud/developer-tools/mcp-tools-reference)) | `https://api2.arduino.cc/mcp?tools=essentials` |
| Transport | Streamable HTTP; often labeled HTTP |
| OAuth client ID | `X62NtK1cUJy3OomZReAbLC7WMdodg8ZX` |
| Callback port, for clients with a configurable local callback | `8765` |

Follow these steps:

1. Open your client's MCP or connector settings and add a remote server.
2. Enter the server URL and select HTTP transport and OAuth authentication.
3. Enter the client ID if the client provides a field for a preconfigured OAuth application. Configure its callback settings to match a registered redirect URI (if available).
4. Save the connection, start authentication, and authorize access in your browser.
5. Check that the client lists the Arduino Cloud tools, then try the [verification prompt](#verify-the-connection).

OAuth configuration names and callback behavior differ between clients.

### Claude (Web, Desktop, Mobile)

Add it once on claude.ai and it is available in the Claude web, desktop, and mobile apps signed in to the same account.

1. In [claude.ai](https://claude.ai), select **Plugins** in the sidebar, then **Add** → **Custom connector**.
2. Enter the name `Arduino Cloud` and the MCP server URL `https://api2.arduino.cc/mcp`, then select **Continue**.

   ![The Add custom connector dialog in Claude.](assets/claude-add-custom-connector.png)

3. On the next screen, make sure **Use your own OAuth client** is selected, and enter `X62NtK1cUJy3OomZReAbLC7WMdodg8ZX` as the **OAuth client ID**. Leave **OAuth client secret (optional)** empty.

   ![Entering the OAuth client ID for the Arduino Cloud connector.](assets/claude-connector-oauth-client.png)

   Optionally, to make a shared Space the default for this connector, select **Add header** under **Request headers** and add `X-Organization` with the Space ID as its value. See [Choose the Right Space](#choose-the-right-space).

4. Scroll to the bottom of the dialog to save the connector, then connect it. Sign in with your Arduino account and select **Accept** on the authorization screen.
5. In a chat, open the tools menu and make sure **Arduino Cloud** is enabled.

On Team and Enterprise plans, an Owner adds the connector under **Organization settings → Connectors**; members then connect their own Arduino account.

<Alert type="note">

Connector settings cannot be edited after they are saved. To fix a wrong client ID, remove the connector and add it again.

</Alert>

### Claude Code

#### Add It From the Command Line

Run the command for your shell on a single line. The commands differ only in how quotation marks are escaped, because shells pass quotes to programs differently. `--scope user` makes the server available in all your projects; [MCP installation scopes](https://code.claude.com/docs/en/mcp#mcp-installation-scopes) lists the other scopes.

**macOS and Linux (bash, zsh)**

```bash
claude mcp add-json --scope user arduino-cloud '{"type":"http","url":"https://api2.arduino.cc/mcp","oauth":{"clientId":"X62NtK1cUJy3OomZReAbLC7WMdodg8ZX","callbackPort":8765,"authServerMetadataUrl":"https://login.arduino.cc/.well-known/oauth-authorization-server"}}'
```

**Windows PowerShell**

Inner quotation marks are escaped with a backslash.

```powershell
claude mcp add-json --scope user arduino-cloud '{\"type\":\"http\",\"url\":\"https://api2.arduino.cc/mcp\",\"oauth\":{\"clientId\":\"X62NtK1cUJy3OomZReAbLC7WMdodg8ZX\",\"callbackPort\":8765,\"authServerMetadataUrl\":\"https://login.arduino.cc/.well-known/oauth-authorization-server\"}}'
```

**Windows Command Prompt (cmd)**

The whole JSON is wrapped in double quotes, and the inner quotation marks are escaped with a backslash.

```cmd
claude mcp add-json --scope user arduino-cloud "{\"type\":\"http\",\"url\":\"https://api2.arduino.cc/mcp\",\"oauth\":{\"clientId\":\"X62NtK1cUJy3OomZReAbLC7WMdodg8ZX\",\"callbackPort\":8765,\"authServerMetadataUrl\":\"https://login.arduino.cc/.well-known/oauth-authorization-server\"}}"
```

Then:

1. Start `claude`, type `/mcp`, select **arduino-cloud** and **Authenticate**. Before you sign in, the server's status is **needs sign-in**.

   ![Starting authentication for the arduino-cloud server in Claude Code.](assets/claude-code-authenticate.png)

2. Sign in to your Arduino account in the browser and select **Accept** to authorize the Arduino IoT MCP application. Claude Code receives the login on `localhost:8765`.

   ![Authorizing the Arduino IoT MCP application in the browser.](assets/arduino-authorize-app.png)

3. Back in `/mcp`, the server shows as connected.

You can now describe what you want in a regular Claude Code prompt. For example, the request below creates a Thing with three variables. Claude asks for any required details it is missing, such as the Thing's name and timezone:

```
Create a Thing with three variables: temperature, light switch and motion detection
```

![Claude Code creating a Thing with temperature, light switch, and motion variables in Arduino Cloud.](assets/claude-code-example.png)

#### Add It From the Configuration File

Use this if the command fails or you prefer editing files. [MCP installation scopes](https://code.claude.com/docs/en/mcp#mcp-installation-scopes) describes which file each scope uses.

```json
{
  "mcpServers": {
    "arduino-cloud": {
      "type": "http",
      "url": "https://api2.arduino.cc/mcp",
      "oauth": {
        "clientId": "X62NtK1cUJy3OomZReAbLC7WMdodg8ZX",
        "callbackPort": 8765,
        "authServerMetadataUrl": "https://login.arduino.cc/.well-known/oauth-authorization-server"
      }
    }
  }
}
```

Then follow the same steps above.

### Codex CLI

Codex CLI takes the client ID on the command line and the callback port from its config file.

1. Add the server:

   ```bash
   codex mcp add arduino-cloud --url https://api2.arduino.cc/mcp --oauth-client-id X62NtK1cUJy3OomZReAbLC7WMdodg8ZX
   ```

2. Fix the callback port in `~/.codex/config.toml` (top level, not inside a section):

   ```toml
   mcp_oauth_callback_port = 8765
   ```

3. Sign in with `codex mcp login arduino-cloud` and complete the login in the browser.

<Alert type="warning">

Without the fixed port, Codex picks a random one and the Arduino login refuses the callback.

</Alert>

### VS Code With GitHub Copilot

VS Code asks for the client ID the first time the server starts, then remembers it. MCP tools are used from Copilot Chat in **Agent** mode.

Requirements: an up-to-date VS Code and the GitHub Copilot extension, signed in and enabled.

1. Open the Command Palette (`Cmd+Shift+P` / `Ctrl+Shift+P`) and run **MCP: Add Server…**. Choose **HTTP**, enter `https://api2.arduino.cc/mcp`, name it `arduino-cloud`, and save it to your user settings (or to the workspace). Alternatively, create `.vscode/mcp.json`:

   ```json
   {
     "servers": {
       "arduino-cloud": {
         "type": "http",
         "url": "https://api2.arduino.cc/mcp"
       }
     }
   }
   ```

2. Start the server, in any of these ways:
   - Command Palette → **MCP: List Servers** → **arduino-cloud** → **Start Server**.
   - With the configuration file open, the small grey **▷ Start** link above `"arduino-cloud"`.
   - Extensions view (`Cmd+Shift+X`) → **MCP Servers – Installed** → gear next to **arduino-cloud** → **Start Server**.
3. When VS Code asks for a client ID, paste `X62NtK1cUJy3OomZReAbLC7WMdodg8ZX`. If it asks for a client secret, leave it empty and press Enter.
4. Sign in to your Arduino account in the browser; VS Code receives the login and may ask you to trust the server.
5. Open Copilot Chat (`Ctrl+Cmd+I` / `Ctrl+Alt+I`), switch the mode at the bottom of the input from **Ask** to **Agent**, and check under the tools icon that the **arduino-cloud** tools are ticked.

Logs: **MCP: List Servers** → **arduino-cloud** → **Show Output**.

## Verify the Connection

Start with a request that reads your account without changing it:

```
List the Spaces I can access and my role in each one. Then list the Things in my personal space.
```

Your assistant should retrieve your accessible Spaces and Things from Arduino Cloud. An empty Thing list can be valid if you have not created any Things in that space.

Next, try:

```
What can you do with my Arduino Cloud account through MCP?
```

Your assistant can retrieve the server's capability guide to explain the available operations and their constraints.

## Choose the Right Space

Include the Space name in your request when working with shared resources:

```
In the Greenhouse Team Space, list the devices and tell me which are offline.
```

The assistant resolves the Space and scopes its requests to that organization. Without a Space in the request, requests use your personal space.

To make a shared Space the default for every request, add the header `X-Organization: <space-id>` to the server configuration in your client. Ask the assistant to list your Spaces to find the ID. A Space named in a request still takes priority over the header.

If multiple Things, devices, or dashboards have the same name, the assistant may ask you to choose the intended resource. Include the Space and a clear resource name to reduce ambiguity.

## Troubleshooting

| Problem | What to check |
|---|---|
| Arduino page "Oops!, something went wrong" | Wrong client ID or a callback the login does not accept. Paste the client ID again and check the callback. |
| "Callback URL mismatch" | The client uses a port or address that is not registered. Claude Code and Codex: fixed port `8765`. Make sure nothing else is using the port. |
| "does not support dynamic client registration" | The client was set up without the client ID. Add it as shown for that client. |
| `[FORBIDDEN]` | Check the resource ID and Space, then your role's permissions. This can also mean your account's plan does not include MCP. Use an account or a Space with a plan that includes it. |
| `[UNAUTHENTICATED]` | The session can no longer be used. Sign in again from your client's MCP settings. This is different from `[FORBIDDEN]`, which does not mean your sign-in expired. |
| `[UNAVAILABLE] could not check the plan…` | Temporary problem checking your plan. Retry after a few seconds; if it persists, contact support. |
| `[RATE_LIMITED]` | Too many requests in a short time. Wait as the message says, then retry. |
| Tools missing in the chat | Server not started or not enabled in the chat. Check that it shows as connected and that its tools are enabled. |
| The browser does not open | Open the authorization URL provided by the client and follow its sign-in instructions. In remote environments, follow the client's documented callback procedure. |
| A Thing or dashboard appears to be missing | Check the selected Space and the resource name or ID. Requests use your personal space unless another Space is specified or configured as the default. |

## Known Limitations

- The Arduino Cloud MCP server is not compatible with ChatGPT.

## Disconnect Your Client

Remove or disable `arduino-cloud` in your client's MCP settings when you no longer want it available. To remove the CLI configuration, run the command for your client. For example:

```bash
claude mcp remove arduino-cloud
```

```bash
codex mcp remove arduino-cloud
```

Removing configuration and clearing stored OAuth credentials are separate client actions. Use the client's authentication controls to clear credentials as well: in Claude Code, open `/mcp`, select **arduino-cloud** and clear its authentication; in Codex CLI, run `codex mcp logout arduino-cloud`. To sign in with a different account, disconnect the server in the client and connect again.

## Related Articles

- [MCP: Overview](/arduino-cloud/developer-tools/mcp-overview)
- [MCP: Tools Reference](/arduino-cloud/developer-tools/mcp-tools-reference)
