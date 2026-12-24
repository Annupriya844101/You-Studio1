# Android cloud preview

This is the simplest Android-only route to open You-Studio over HTTPS. It uses the free Render preview blueprint and is intended to verify the dashboard and demo flow, not to host a permanent creator workspace.

## Deploy from an Android phone

1. Sign in to Render in Chrome and open **Blueprints**.
2. Choose **New Blueprint Instance** and connect Annupriya844101/You-Studio1.
3. In the blueprint file selector, choose render-free-preview.yaml.
4. Name the service you-studio-preview and create it.
5. Wait for the first Docker build and the /health check to finish.
6. Open the HTTPS onrender.com URL in Android Chrome.
7. Open Chrome's menu and choose **Install app** or **Add to Home screen**.

The preview blueprint sets DEMO_MODE=1, uses the local slideshow renderer, and generates an API_KEY. Keep that key private. The preview is for checking the interface and demo sandbox only.

## Important free-tier limitations

- This blueprint intentionally has **no persistent disk**. Render's free filesystem is ephemeral: generated videos, SQLite state and uploaded files can disappear after a restart or redeploy.
- Free services can sleep when idle, so the first request may take time to wake up.
- The demo mode disables real channel publishing. This is not a production YouTube automation server.
- Hosted AI providers are not configured. A working paid or separately hosted AI provider is needed for real AI scripts, voice or image generation.
- Do not enter real channel credentials or upload private documents to this preview.

## For persistent production use

Use the regular render.yaml blueprint only after choosing a paid persistent disk and reviewing the current hosting cost. Set DEMO_MODE=0, keep API_KEY enabled, configure provider secrets in Render's environment settings, and back up the mounted data/config/uploads directories. FFmpeg video rendering needs more memory and runtime than a static website.

## Troubleshooting

- If the health check fails, open the Render service's **Logs** and inspect the Docker startup error.
- If Chrome does not show the install prompt, use **⋮ → Install app / Add to Home screen** after the site has loaded over HTTPS.
- Offline mode caches only the app shell. Video rendering, jobs, uploads and dashboard data still require the server.
