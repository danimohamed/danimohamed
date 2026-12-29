# Daniox · Serving open-source LLMs through one API

[Live platform](https://daniox.tech/) · [Try Chat](https://chat.daniox.tech/) · [Model catalog](https://daniox.tech/#models) · [Back to my profile](https://github.com/danimohamed#selected-projects)

I deploy open-source large language models (LLMs) on infrastructure from multiple inference providers. I built and run the **Daniox gateway** to give developers access to those models through a single API. Their agents and applications use a Daniox key and the same base URL, even when I move a model to a different provider.

## Architecture

<picture>
  <source media="(max-width: 620px)" srcset="../assets/daniox-architecture-compact.svg">
  <img src="../assets/daniox-architecture.svg" width="100%" alt="I deploy open-source LLMs with inference providers. My Daniox gateway routes requests and makes the models available through one API for coding tools, agents, workflows and apps.">
</picture>

- **Model hosting** · Each provider runs model inference. I map public model IDs to the deployments behind them, so clients only need the [Daniox catalog](https://daniox.tech/#models).
- **Gateway** · I use Fastify to check each key’s permissions and limits, route the request and record token usage. Developers can inspect requests and charges in their dashboard.
- **Developer API** · Clients send OpenAI-compatible messages to `POST /v1/chat/completions`. They receive a JSON reply or, when supported, a stream of server-sent events.
- **Chat** · I also built [Daniox Chat](https://chat.daniox.tech/) for people who want to use a model in the browser. The web interface uses Next.js and TypeScript. Chat has its own limits and the API is billed separately.

## Connecting tools and agents

Use the [developer platform](https://platform.daniox.tech/) to create a scoped API key. Set the client’s base URL to `https://api.daniox.tech/v1`, select **Chat Completions** and choose a model allowed by the key. For an agent that calls tools, check that the chosen model supports tool calls.

| Client | How to connect |
| :--- | :--- |
| **GitHub Copilot Chat** | I built a VS Code extension that adds Daniox models to the model picker. You can also configure a [custom endpoint in VS Code](https://code.visualstudio.com/docs/agent-customization/model-providers) when your Copilot settings allow it. |
| **GitHub Copilot CLI** | Configure [your own provider](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference#providersjson) with type `openai`, the Daniox base URL and `wireApi` set to `completions`. |
| **OpenCode and Cline** | Add a [custom provider in OpenCode](https://opencode.ai/docs/providers/#custom) or choose [OpenAI Compatible in Cline](https://docs.cline.bot/provider-config/openai-compatible). Supply the base URL, key and model ID. |
| **Pi and custom agent harnesses** | In [Pi’s model configuration](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md#configure-a-compatible-endpoint), set `api` to `openai-completions`. In your own harness, keep tool execution and permissions in your code and send the results back to the model. |
| **Codex** | Expose a function such as `summarize_ticket` through [your own MCP server](https://developers.openai.com/codex/mcp/). The function calls Daniox while Codex keeps its current model. Using Daniox as the primary [Codex model provider](https://developers.openai.com/codex/config-reference/) would require an adapter that translates Responses API requests, tool calls and streams to and from Chat Completions. |
| **Harness and n8n** | Use a [Harness HTTP step](https://developer.harness.io/docs/continuous-delivery/x-platform-cd-features/cd-steps/utilities/http-step/) to draft release notes from commit summaries, or an [n8n HTTP Request node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) to classify a support request. |

## A support dashboard with Spring Boot and Angular

A support agent opens a ticket in an Angular dashboard and clicks **Summarize**. The Spring Boot backend reads the ticket, sends the relevant text to Daniox and returns a one-sentence summary. A mobile app can reuse that backend. The API key stays on the server.

> **Ticket** · The box arrived on time, but the charging cable was missing.
>
> **Example summary** · The customer reports a missing charging cable.

<details>
<summary><strong>Java example with Spring Boot and RestClient</strong></summary>

This example uses Java 17 and Spring Boot 3.5 with Spring Web. Set `DANIOX_API_KEY` in the server environment and pass the ticket text to `summarize`.

```java
import com.fasterxml.jackson.databind.JsonNode;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
class TicketSummarizer {
    private final RestClient daniox;

    TicketSummarizer(RestClient.Builder builder, @Value("${DANIOX_API_KEY}") String key) {
        daniox = builder.baseUrl("https://api.daniox.tech/v1")
                .defaultHeaders(headers -> headers.setBearerAuth(key))
                .build();
    }

    String summarize(String ticket) {
        var messages = List.of(
                Map.of("role", "system", "content", "Summarize this ticket in one sentence."),
                Map.of("role", "user", "content", ticket)
        );
        JsonNode reply = daniox.post().uri("/chat/completions")
                .body(Map.of("model", "daniox-auto", "messages", messages, "stream", false))
                .retrieve().body(JsonNode.class);

        String text = reply == null ? null : reply.at("/choices/0/message/content").asText(null);
        if (text == null || text.isBlank()) {
            throw new IllegalStateException("Daniox returned no summary");
        }
        return text;
    }
}
```

</details>

## Choosing a model

For a fixed model, set `model` to an authorized ID such as `daniox-smart`. In the example above, `daniox-auto` lets the gateway choose among eligible models based on the task, prompt length, context limits, estimated cost and availability.

**Why the first token matters** · If a model is unavailable, Auto can retry or choose another route before a stream starts. Once the user has seen part of a reply, switching models could produce an inconsistent continuation. The client should handle interruptions at that point.

[How Daniox Auto selects a model](https://daniox.tech/#routing) · [Python, Node.js and curl examples](https://daniox.tech/#demo)

[![Daniox homepage showing separate entry points for Chat and the developer API](../assets/daniox-site.jpg)](https://daniox.tech/)
