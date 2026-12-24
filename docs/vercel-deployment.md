# Deploy You-Studio on Vercel

Vercel hosts the **dashboard/PWA** and proxies /api/* to a separate You-Studio backend. It does not run the persistent Express process, SQLite database, scheduler or FFmpeg worker as a long-lived service.

## 1. Import the repository

1. Open https://vercel.com/new on Android Chrome.
2. Sign in with GitHub and import Annupriya844101/You-Studio1.
3. Keep the Root Directory as the repository root.
4. Vercel should detect vercel.json. The static output directory is dashboard.
5. Deploy. The dashboard shell is served over HTTPS.

## 2. Connect the backend

In Vercel Project → Settings → Environment Variables, add BACKEND_URL with the public HTTPS origin of the separately hosted You-Studio backend, with no trailing slash.
Redeploy after saving the variable. The proxy forwards /api/*, request methods, headers, streaming responses and request bodies to that backend. Keep the backend API_KEY enabled; the dashboard's API-key setup sends x-api-key through the proxy.
If BACKEND_URL is empty, the dashboard is still hosted but API calls return BACKEND_NOT_CONFIGURED. This is intentional and avoids pretending that the server is running.

## 3. Backend requirements

Run the existing Dockerfile/Compose app on a long-running container host. Mount persistent storage for data, config, uploads and logs. Set HOST=0.0.0.0, PORT=3456, API_KEY to a strong secret, and DEMO_MODE=0 for real use. Add AI provider keys only in the backend host's secret environment settings. Do not put provider secrets in Vercel frontend variables.
The backend must be reachable over HTTPS and should expose /health.

## 4. Important limitations

- A Vercel Hobby Function has a maximum duration of 300 seconds and a read-only filesystem except for temporary scratch storage. It is not the place for persistent SQLite or background FFmpeg rendering.
- Vercel deployment does not itself create a backend, persistent disk, YouTube OAuth credentials or AI provider keys.
- Vercel's free/Hobby plan is subject to current usage and fair-use limits. Check Vercel pricing and terms before commercial use.
- First deploy without BACKEND_URL to verify the PWA shell; connect a backend before expecting dashboard data or video generation to work.
