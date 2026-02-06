# IDS - Intrusion Detection System

A modern frontend for detecting known and zero-day cyber attacks using Machine Learning (ML) and Transfer Learning (TL) approaches. Classify network traffic as **malicious** or **safe** with real-time analysis.

## Features

- **Threat Detection** — Run ML or TL models on packet/traffic data
- **Dashboard** — Malicious vs safe analysis with charts and statistics
- **History** — Full input/output details for every detection
- **Responsive UI** — Dark cybersecurity-themed design

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/     # Layout, sidebar, shared UI
├── context/        # App state (history, stats)
├── pages/          # Home, Detection, Dashboard, History
├── services/       # API client for backend integration
└── index.css       # Global styles
```

## Backend Integration

The Detection page currently uses mock data for demo. To connect your ML/TL API:

1. Set `VITE_API_URL` in `.env` to your API base URL
2. Your API should accept POST to `/detect` with:
   - `packetData`: string
   - `modelType`: `"ml"` | `"tl"`
   - `features?`: optional feature object

3. Return JSON: `{ prediction, confidence, attackType? }`

See `src/services/api.ts` for the interface.

## Build

```bash
npm run build
```

Output in `dist/`.
