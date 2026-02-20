# Weather Dashboard

Modern weather dashboard built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Features

- **City search** – Search by city name using a clean search bar.
- **Current conditions** – Temperature, feels like, humidity, and description.
- **OpenWeatherMap API** – Uses the public API (placeholder key in code).
- **Error handling** – Clear "City not found" message for invalid queries.
- **Loading state** – Subtle loading spinner while fetching data.
- **Responsive UI** – Looks great on mobile and desktop.

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Set your OpenWeatherMap API key:

- Open `src/app/page.tsx`.
- Replace `YOUR_OPENWEATHER_API_KEY` with your actual key from OpenWeatherMap.

3. Run the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000` in your browser.

## Notes

- This project uses the **App Router** (`src/app`) and **TypeScript** by default.
- Tailwind CSS is configured in `tailwind.config.ts` and `src/app/globals.css`.

