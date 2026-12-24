# <img src="dashboard/mark.svg" width="34" alt=""> You-Studio

**Your AI video studio: turn a topic, article or GitHub repository into a narrated video and vertical Shorts.** This self-hosted AI video generator lets you edit the script before paying for media, fix individual scenes and download the finished files. Connect a channel when you want to schedule uploads and learn from retention data.

[![CI](https://github.com/Annupriya844101/You-Studio1/actions/workflows/ci.yml/badge.svg)](https://github.com/Annupriya844101/You-Studio1/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js 22.13+](https://img.shields.io/badge/Node.js-22.13%2B-407947)](package.json)

[Quick start](#quick-start) · [AI providers](#ai-providers) · [CLI](#command-line) · [MCP](#mcp-server) · [Docker](#docker)



*The demo uses a fictional channel and [AI-generated illustrations](assets/demo/artwork/README.md). The sample is a silent MP4 rendered locally from [three slides of plain text](assets/demo/storyboard.txt).*

## Quick start

Use **Node.js 22.13+** and npm. These instructions follow the `main` branch.

```bash
git clone https://github.com/Annupriya844101/You-Studio1.git
cd You-Studio1
npm ci
npm run sample
```

The last command prints the path to a new MP4 in `data/videos/`. It uses Sharp and FFmpeg on your machine. No API key, browser download or YouTube account is required. If the optional FFmpeg binary is unavailable, install FFmpeg or set `FFMPEG_PATH`. [Troubleshooting](docs/troubleshooting.md)

### Android install (PWA)

You-Studio includes an installable web-app shell for Android Chrome. Deploy it behind **HTTPS**, open the site in Chrome, then use **Install app** when the browser offers it (or Chrome menu → **Install app / Add to Home screen**). The app opens in a standalone window with its own icon.

The service worker caches only the dashboard shell and static assets. It deliberately does **not** cache API responses, credentials, generated videos or workspace data. When offline, the app shows an offline notice; video generation and dashboard data still require a connection to the You-Studio server.

See [Vercel deployment](docs/vercel-deployment.md) for the dashboard/PWA + backend proxy setup, or [Android cloud preview deployment](docs/android-cloud-preview.md) for a free, demo-only Render deployment. It is not persistent storage or a production video worker.

## Make your own video without keys



Run `npm run demo` and open [localhost:3456](http://localhost:3456). Choose **Create video → Local storyboard**. Try a vertical frame, pick a backdrop and select **Render MP4**. Download your cut before closing the dialog. The demo uses temporary data and disables publishing.

For your own voiceover and artwork, save a text file like `shots.txt`. Put a blank line between slides.

```text
Start wide
Frame the whole bridge between the hills.

Move closer
Follow one red cable up to the tower.
```

```bash
node bin/cli.js storyboard shots.txt --vertical
```

Add `--output first-cut.mp4` to name the file, `--audio voice.wav` to time the slides to your recording and `--image photo.jpg` to use your own backdrop. [Storyboard options](docs/features.md#local-storyboards)



## Make a narrated video

Stop the demo with **Ctrl+C**. Choose [text and voice providers](#ai-providers), then run `npm start`. You can skip YouTube sign-in.

1. **Write the brief.** In **Create video → AI production**, enter a topic, import a public URL or choose a recipe. Check **Pause for script review before generating media**.
2. **Edit the narration.** In **Overview → Review script**, check the source notes, rewrite the lines and select **Approve script & render**. The script survives a restart. Approving it starts production and keeps the finished video in review.
3. **Review the cut.** Open **Pipeline**. Replace a visual, regenerate a line of narration or [rebuild a scene](docs/features.md#scene-repair-studio-and-narration). Check the title, thumbnail, sources, rights and disclosures. Imported claims still need your review.
4. **Take the files with you.** In **Shorts**, choose and render vertical clips. In **Distribution**, select **Download review ZIP** for the MP4, available thumbnail and captions, rendered Shorts, YouTube metadata and social copy. [What’s included](docs/features.md#review-zip)



## AI providers

| How you want to work | What to configure |
| --- | --- |
| Run on your own hardware | [Ollama or an OpenAI-compatible server](docs/providers.md#local-generation) for scripts, Kokoro or Piper for voice, and local slides for visuals |
| Use a hosted provider | Run `npm run walkthrough`. Gemini and OpenAI can supply text, narration and images with the right account access. Pair text-only providers such as OpenRouter or DeepSeek with a [voice provider](docs/providers.md#narration). |
| Add footage | Choose [stock photos or clips](docs/providers.md#images-and-stock-footage), upload a replacement scene or opt into [generated video](docs/providers.md#video). |

Hosted services may charge for requests. The default slideshow renderer can still request images from configured cloud providers. For local production, leave hosted keys unset and use local text and voice servers. The review pause happens **after** text generation.

## Features

| Creator task | Tools in the self-hosted studio |
| --- | --- |
| Plan a channel | [Channel strategy](docs/features.md#autonomous-channel-operator), a content calendar, reusable recipes and [audience ideas](docs/features.md#audience-engagement-studio) |
| Finish a cut | [Resume a failed job](docs/features.md#resumable-generation), repair scenes, correct spoken pronunciations and mix music under the voice |
| Prepare YouTube SEO | Edit titles, descriptions and tags, preview thumbnails in a feed and review [suggested chapters](docs/features.md#review-zip) |
| Reach another audience | [9:16 Shorts](docs/features.md#shorts-repurposing-studio), animated captions or no captions, and [localized subtitles and dubbing](docs/features.md#localization--dubbing-studio) |
| Improve the next upload | Review [scene retention](docs/features.md#scene-aware-retention), compare [packaging experiments](docs/features.md#controlled-growth-experiments) and approve lessons from published videos |
| Manage multiple channels | Keep [workspaces](docs/features.md#multi-channel-command-center) separate, each with its own database, assets, credentials and review settings |

## Automation

**Manual approval is on by default.** For a connected channel, enable the YouTube Data API v3 and YouTube Analytics API in [Google Cloud](https://console.cloud.google.com/), create a Desktop app OAuth client and run `npm run walkthrough`. If the app is in testing, add the channel owner as a test user.

Run **Readiness → Run verified check**. This can call paid text and voice providers. Image and video probes have separate opt-ins. In **Review studio → Details**, choose privacy and publish time, then **Approve & schedule**. Simulated output cannot be published.

`npm start` runs [scheduled jobs](docs/features.md#automation-schedule) on the server clock. Choose **Pause automation** to stop scheduled work for a channel. **Pause operator** only pauses its strategy. [Anonymous milestone reporting](docs/features.md#activation-measurement-and-privacy) is off by default.

## CLI, MCP and Docker

### Command line

Run [the CLI](bin/cli.js) from the repository root. `create` uses the default workspace and your configured providers. It leaves publishing to the dashboard.

```bash
node bin/cli.js recipes
node bin/cli.js create "Why Concorde retired" --recipe faceless-history --review-script
node bin/cli.js create --from-url https://github.com/Annupriya844101/You-Studio1 --short
```

`--short` targets a 2–4 minute source video. A direct render also proposes up to three vertical clips. Use `--captions none` to skip subtitle files and Short burn-in.

Use the ID printed after a completed render with `node bin/cli.js export-pack <productionId> --zip review.zip` or `node bin/cli.js receipt <productionId>`.

### MCP server

Connect the [stdio server](mcp/server.js) to an MCP client using the absolute path to your checkout.

```json
{
  "mcpServers": {
    "youtube-automation-agent": {
      "command": "node",
      "args": ["/absolute/path/to/youtube-automation-agent/mcp/server.js"]
    }
  }
}
```

Try *“What’s waiting for review, and what’s scheduled for the next seven days?”* The server can also import sources, add ideas, propose Shorts and build export packs in the default workspace. [Agent skill](skills/youtube-automation-agent/SKILL.md)

### Docker

Run `docker compose up -d --build`. [Compose](docker-compose.yml) binds the dashboard to localhost and mounts `data/`, `config/`, `logs/` and `uploads/`. The optional [local profile](docs/providers.md#local-generation) adds Ollama. Keep the dashboard private and protect network access. [HTTP API and authentication](docs/api.md)

## Docs

[Feature guide](docs/features.md) · [Provider setup](docs/providers.md) · [HTTP API](docs/api.md) · [Troubleshooting](docs/troubleshooting.md) · [Changelog](CHANGELOG.md) · [Discussions](https://github.com/Annupriya844101/You-Studio1/discussions)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for tests, browser checks and provider extensions. [Share a verified production](examples/README.md) or [refresh the demo screenshots](assets/demo/README.md).

## Built by

[@darkzOGx](https://github.com/darkzOGx) · [X](https://x.com/darkzOGx) · [Ladera Labs](https://laderalabs.io)

<details>
<summary>More from darkzOGx</summary>

[darkzloop](https://github.com/darkzOGx/darkzloop) · [darkzBOX](https://github.com/darkzOGx/darkzBOX) · [open-sales-researcher](https://github.com/darkzOGx/open-sales-researcher) · [darkzseo](https://github.com/darkzOGx/darkzseo) · [ConstructionBids.ai](https://constructionbids.ai)

</details>

## License

[MIT](LICENSE). See [acknowledgments](docs/providers.md#acknowledgments). Use content you have rights to and follow [YouTube’s Terms of Service](https://www.youtube.com/t/terms) and Community Guidelines.
