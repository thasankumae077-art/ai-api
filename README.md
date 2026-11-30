# FX Fundamentals Pro 2.0

A private FX and macro research terminal built with Expo / React Native and a Node.js API. The project includes an Android APK build profile, an Expo web build, and a Render Blueprint that deploys the API and website together.

## What is included

- G8 macro fundamentals with a seven-factor, source-attributed score breakdown.
- Policy rates, yields, real yields, inflation, growth, labour, central-bank guidance and CFTC positioning.
- Currency strength, pair/asset scanner, cross-asset dashboard and 30D/60D/90D correlation analysis.
- Swing-trading research: macro regime, divergence scanner, COT crowding, surprise tracker and thesis invalidation alerts.
- Daily Research Brief: currency leadership, pair divergences, upcoming high/medium-impact events, news context and freshness status.
- News feed, economic calendar, risk calculator, trade journal and AI chart-vision / copilot tools.
- Local cached data, source/observation-date labels, stale-data warnings and biometric unlock on supported Android devices.
- API password protection for market data and AI endpoints, constant-time password comparison and per-IP AI/login rate limits.

The platform is research software. It does not provide verified trade probabilities, execution prices or investment advice.

## 1. Push the project to GitHub

Upload **the contents of this folder** to a new GitHub repository. Keep the directory structure intact:

```text
FX-Fundamentals-Pro/
  App.js
  app.json
  eas.json
  package.json
  render.yaml
  make-icons.js
  backend/
    server.js
    package.json
  public/
  assets/
  scripts/
```

Do not upload `.env` files or real API keys/passwords. The `.gitignore` already excludes them.

## 2. Deploy API + website to Render

1. In Render, choose **New → Blueprint** and connect the GitHub repository.
2. Render reads `render.yaml` and creates two services: `fx-fundamentals-api` and `fx-fundamentals-web`.
3. In the API service's Environment page, set `APP_PASSWORDS` to a long, random password. You may use `DESK_PASSWORD` instead, but `APP_PASSWORDS` is preferred. Multiple passwords can be comma-separated.
4. Set `GEMINI_API_KEY` to enable the AI Copilot and chart-vision analyst. The non-AI market data endpoints do not require this key.
5. Confirm `ALLOWED_ORIGINS` contains the exact HTTPS origin of the Render static website. Add your custom website domain here too, comma-separated.
6. Wait for the API health check at `https://fx-fundamentals-api.onrender.com/api/health` to return `{"ok":true,...}`. Then open the static website URL shown in Render.

The Render Blueprint starts on the **Free** plan. Free web services can sleep after inactivity; the first request after sleep can take around 30 seconds. For regular use, move the API service to an always-on paid instance in Render.

### If Render gives the services different names

Update all matching references in `render.yaml`, `eas.json`, and `.env` / `.env.example`. In `render.yaml`, the static service gets the API host from the API service using `fromService`; this avoids hardcoding a host in the web build. In `eas.json`, the APK build URL is explicit and must match the API's HTTPS host.

## 3. Build the Android APK

The Android APK is produced by Expo Application Services (EAS), not by Render.

On a computer with Node.js 20 or newer:

```bash
npm install
npm install --global eas-cli
eas login
```

Check that `eas.json` points to the deployed API host, then run:

```bash
eas build --platform android --profile preview
```

EAS builds an installable **APK** and provides a build/download link when complete. For a Play Store Android App Bundle instead, run:

```bash
eas build --platform android --profile production
```

The `preview` profile is intentionally configured as an APK. If the Render API host changes, update `EXPO_PUBLIC_API_URL` in both EAS profiles before building again.

## 4. Run locally

Create a local `.env` file from `.env.example` and set the API URL. Then:

```bash
npm install
npx expo start
```

To run the backend locally:

```bash
cd backend
# Set APP_PASSWORDS (or DESK_PASSWORD) and optionally GEMINI_API_KEY in your shell.
npm install
npm start
```

The API listens on `PORT` or port 3000. Its health endpoint is public; all other `/api/*` routes require the `x-desk-pin` header. The app sends that header after the password gate has verified the desk password.

## 5. Environment variables

| Variable | Where | Required | Purpose |
|---|---|---:|---|
| `APP_PASSWORDS` | Render API | Yes | Password allowlist for the app and its data API |
| `DESK_PASSWORD` | Render API | Alternative | Single-password fallback if `APP_PASSWORDS` is not set |
| `GEMINI_API_KEY` | Render API | For AI only | Gemini AI Copilot and chart-vision analysis |
| `ALLOWED_ORIGINS` | Render API | Yes for web | Exact HTTPS origins allowed by CORS |
| `EXPO_PUBLIC_API_URL` | Web build / EAS | Yes | Public API origin compiled into the client |
| `PORT` | Backend host | No | Port supplied by Render or local environment |

**Security note:** the app password is a shared desk credential, not individual user accounts. Use HTTPS, choose a long random value, keep secrets out of GitHub, and rotate the password if a device is lost. Because the client must send the shared password to the API, this is appropriate for a private, controlled desk, not a public multi-user SaaS authentication system.

## 6. Data and model limitations

- The G8 history endpoint uses ECB daily reference exchange rates; those are not live executable quotes. Where available, the pair scanner separately displays Yahoo Finance intraday quotes and source timestamps.
- Some indicator series depend on external providers and may be unavailable, delayed, revised or stale. Inspect each indicator's source, observation date and freshness label before relying on it.
- COT reports are weekly, and some currency positioning is proxied through listed futures markets.
- The historical 30D/60D test is now explicitly a **price-momentum reference test** using only historical data available at each test date. It is not a backtest of the full fundamental score and excludes spreads, swaps, commissions and slippage.
- Macro-score confidence and regime confidence are model outputs, not empirically calibrated probabilities of trade success.
- AI chart analysis can misread screenshots or infer levels incorrectly. Verify every level against the original chart and current market data.

## 7. Validation commands

```bash
npm run check
npm install
npx expo-doctor
npm run export-web
```

`npm run export-web` creates the static web application in `dist/`. `npm run check` performs Node syntax checks on the API and build scripts.
