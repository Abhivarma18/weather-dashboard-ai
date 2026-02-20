"use client";

import { useEffect, useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { WeatherCard } from "@/components/WeatherCard";
import { Spinner } from "@/components/Spinner";

type OpenWeatherResponse = {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: {
    description: string;
  }[];
  cod?: string | number;
  message?: string;
};

interface WeatherData {
  city: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  description: string;
}

async function fetchWeather(city: string): Promise<WeatherData> {
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

  if (!apiKey) {
    throw new Error("Missing NEXT_PUBLIC_WEATHER_API_KEY");
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);
  // Simple debug log for city and status
  console.log("[weather] fetch", { city, status: response.status });
  const data = (await response.json()) as OpenWeatherResponse;

  if (!response.ok || data.cod === "404" || data.cod === 404) {
    throw new Error("City not found");
  }

  return {
    city: data.name,
    temperature: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    description: data.weather[0]?.description ?? "No description"
  };
}

export default function HomePage() {
  const [query, setQuery] = useState("New York");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setError(null);

    try {
      const result = await fetchWeather(query.trim());
      setWeather(result);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      setWeather(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Fetch initial city on first load
    void handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Weather Dashboard
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Check the weather anywhere
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Search for any city worldwide and get live temperature,
            humidity, and conditions in seconds.
          </p>
        </header>

        <SearchBar value={query} onChange={setQuery} onSubmit={handleSearch} />

        {isLoading && (
          <div className="mt-4 flex justify-center">
            <Spinner />
          </div>
        )}

        {!isLoading && error && (
          <div className="mt-4 rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-100 ring-1 ring-inset ring-red-500/40">
            <p className="font-medium">City not found</p>
            <p className="mt-1 text-xs text-red-100/80">
              Please double‑check the spelling and try again.
            </p>
          </div>
        )}

        {!isLoading && weather && !error && (
          <WeatherCard
            city={weather.city}
            temperature={weather.temperature}
            feelsLike={weather.feelsLike}
            humidity={weather.humidity}
            description={weather.description}
          />
        )}

        {!isLoading && !weather && !error && (
          <p className="mt-6 text-center text-sm text-white/80">
            Start by searching for a city above.
          </p>
        )}

        <footer className="mt-4 text-center text-[11px] text-white/60">
          Powered by OpenWeatherMap • Built with Next.js & Tailwind CSS
        </footer>
      </div>
    </main>
  );
}

