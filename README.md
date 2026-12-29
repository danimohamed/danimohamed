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

### [Daniox](https://daniox.tech/) · AI chat and model routing

I built Daniox so developers can switch AI models without rewriting their client. [Daniox Chat](https://chat.daniox.tech/) is a workspace for conversations. The developer API supports OpenAI-compatible chat completions, scoped API keys and token usage tracking.

<p align="center">
  <a href="docs/daniox.md"><img src="assets/daniox-routing.png" width="57%" alt="Daniox routing illustration showing one selected model among three options"></a>
  <a href="https://daniox.tech/"><img src="assets/daniox-site.jpg" width="40.5%" alt="Screenshot of the live Daniox homepage with Chat and API entry points"></a>
</p>

**How a request travels through Daniox** · A caller can name a model or send `daniox-auto`. Auto uses the task, context limits, estimated cost and model availability to choose an eligible model.

<picture>
  <source media="(max-width: 620px)" srcset="assets/daniox-architecture-compact.svg">
  <img src="assets/daniox-architecture.svg" width="100%" alt="The Daniox gateway checks the API key and limits, routes the request to a named model or uses Auto, records usage and returns JSON or a stream.">
</picture>

[Explore the architecture](docs/daniox.md) · [API quickstart](https://daniox.tech/#demo) · [Model catalog](https://daniox.tech/#models)

<sub>Calendar by <a href="https://github.com/lowlighter/metrics">lowlighter/metrics</a> · Language counts use GitHub’s primary language for each public repository. <a href=".github/metrics.mjs">View source</a></sub>
