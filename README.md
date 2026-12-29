<picture>
  <source media="(max-width: 620px)" srcset="assets/metrics-compact.svg">
  <img src="assets/metrics.svg" width="100%" alt="Mohamed Dani — Full-stack developer, Java, Spring Boot and Angular. GitHub repository counts and contribution calendar.">
</picture>

<p align="center">
  Software engineering student at <strong>EMSI</strong> · Marrakech, Morocco<br>
  <a href="https://mohameddani.com/">Portfolio</a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/mohamed-dani-2a8065152">LinkedIn</a>
</p>

## Selected projects

### [SmartParkinGo](https://github.com/danimohamed/smartparkingo) · Parking reservations

Drivers book a parking space in Flutter and present a QR code at the gate. The [Java and Spring Boot service](https://github.com/danimohamed/smartparkingo/blob/main/Backend/src/main/java/org/example/smartparking/service/impl/ReservationServiceImpl.java) checks for overlapping bookings, calculates the fee and issues a QR code for active reservations.

[Booking tests](https://github.com/danimohamed/smartparkingo/blob/main/Backend/src/test/java/org/example/smartparking/service/impl/ReservationServiceImplTest.java) · [QR code service](https://github.com/danimohamed/smartparkingo/blob/main/Backend/src/main/java/org/example/smartparking/service/ReservationQrService.java) · [Source code](https://github.com/danimohamed/smartparkingo)

### [Daniox](https://daniox.tech/) · Open-source LLMs for agents and apps

I deploy **open-source language models** across inference providers and serve them through **my own API gateway**. With the Daniox API, developers can switch models in their agents and apps by changing the `model` field. The API key and base URL stay the same.

<p align="center">
  <a href="docs/daniox.md"><img src="assets/daniox-routing.png" width="57%" alt="Daniox routing illustration showing one selected model among three options"></a>
  <a href="https://daniox.tech/"><img src="assets/daniox-site.jpg" width="40.5%" alt="Screenshot of the live Daniox homepage with Chat and API entry points"></a>
</p>

<picture>
  <source media="(max-width: 620px)" srcset="assets/daniox-architecture-compact.svg">
  <img src="assets/daniox-architecture.svg" width="100%" alt="I deploy open-source LLMs with inference providers. My Daniox gateway routes requests and makes the models available through one API for coding tools, agents, workflows and apps.">
</picture>

**Where developers can use the API**

- **Coding tools and agents** · I built a VS Code extension for GitHub Copilot Chat. OpenCode, Cline and custom agent harnesses can use the OpenAI-compatible Chat Completions endpoint. Codex can call Daniox through a custom MCP tool.
- **Web and mobile apps** · A [Spring Boot service](docs/daniox.md#a-support-dashboard-with-spring-boot-and-angular) can summarize support tickets for an Angular dashboard or a mobile app.
- **Automation** · A Harness pipeline can draft release notes from a change list. An n8n workflow can classify incoming requests.

[Explore the architecture](docs/daniox.md) · [Integration guide](docs/daniox.md#connecting-tools-and-agents) · [API quickstart](https://daniox.tech/#demo) · [Model catalog](https://daniox.tech/#models) · [Try Daniox Chat](https://chat.daniox.tech/)

<sub>Calendar by <a href="https://github.com/lowlighter/metrics">lowlighter/metrics</a> · Language counts use GitHub’s primary language for each public repository. <a href=".github/metrics.mjs">View source</a></sub>
