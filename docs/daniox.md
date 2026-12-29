# Daniox · How a chat request reaches a model

[Live platform](https://daniox.tech/) · [Chat](https://chat.daniox.tech/) · [Model catalog](https://daniox.tech/#models) · [Back to my profile](https://github.com/danimohamed#selected-projects)

I wanted a developer to be able to change models by editing one field in a request. Daniox keeps the chat completions endpoint, authentication and response format consistent across supported models.

[![Daniox homepage showing separate entry points for Chat and the developer API](../assets/daniox-site.jpg)](https://daniox.tech/)

## Two ways to use Daniox

**Chat** lets someone choose a model, revisit earlier conversations and read replies as they arrive. A Daniox account is enough to use Chat within its service limits.

**The developer API** lets a server call a model using an API key. Developers can set key permissions and request limits, then review usage records in the dashboard. API usage is billed separately from Chat. Automatic selection is available through the chat completions API.

## Architecture

The web interface uses Next.js and TypeScript. The API gateway uses Fastify. This diagram follows a request from an application server through the public API.

<picture>
  <source media="(max-width: 620px)" srcset="../assets/daniox-architecture-compact.svg">
  <img src="../assets/daniox-architecture.svg" width="100%" alt="The Daniox gateway checks the API key and limits, routes the request to a named model or uses Auto, records usage and returns JSON or a stream.">
</picture>

1. **Check access.** The application sends a request to `POST https://api.daniox.tech/v1/chat/completions`. The gateway authenticates the key and checks the applicable permissions and limits.
2. **Choose a route.** A named model fixes the target. With `daniox-auto`, Daniox considers the task and estimated prompt length, then weighs context capacity, cost and available health signals across eligible models.
3. **Return the answer.** The gateway calls the selected model. The application receives a JSON response or, where supported, a stream of server-sent events (SSE).
4. **Record usage.** The developer can inspect the recorded request, token counts and charges in the dashboard.

## One request, two routing choices

This example asks for a short summary of a support ticket. It shows a request body without credentials or customer data.

```json
{
  "model": "daniox-auto",
  "messages": [
    {
      "role": "user",
      "content": "Summarize this ticket in one sentence. The parcel arrived on time, but its charging cable was missing."
    }
  ],
  "stream": false
}
```

| Change | Effect |
| :--- | :--- |
| Keep `"model": "daniox-auto"` | Daniox selects an eligible model for the task. |
| Set `"model": "daniox-smart"` | The same client requests Daniox Smart directly, subject to key permissions and availability. |
| Set `"stream": true` | A supported model can return the answer incrementally. |

With `stream` set to `false`, the application reads `choices[0].message.content`. For this example, a possible answer is “The customer received the parcel on time but reported a missing charging cable.” With streaming enabled, the application collects the content deltas as they arrive.

**Why the first token matters.** If a model is unavailable, Auto may retry or choose another eligible route before the stream starts. Once a user has seen part of the answer, switching models could produce an inconsistent continuation. Clients should handle interruptions after streaming begins.

[How Daniox Auto selects a model](https://daniox.tech/#routing) · [Server-side integration examples](https://daniox.tech/#demo)

[![Illustration of Daniox selecting a model for a request](../assets/daniox-routing.png)](https://daniox.tech/#routing)
