# Changelog

## 2.0.0 — Research terminal upgrade

- Added a Daily Research Brief screen and `/api/briefing` endpoint.
- Added source-aware G8 score ranking with visible factor coverage and a low-coverage `INSUFFICIENT DATA` state.
- Protected all API data routes with the desk credential; health and password verification remain public.
- Changed password comparisons to constant-time comparisons and retained per-IP login / AI throttling.
- Fixed the historical test's use of the latest fundamental carry anchor in old periods. It now uses point-in-time price momentum only and states its limitations.
- Added a Render Blueprint for both the Node API and Expo static web app.
- Added a reproducible EAS APK profile, PWA metadata, icon generation and deployment documentation.
