interface WeatherCardProps {
  city: string;
  temperature: number;
  humidity: number;
  description: string;
  feelsLike: number;
}

export function WeatherCard({
  city,
  temperature,
  humidity,
  description,
  feelsLike
}: WeatherCardProps) {
  return (
    <section className="w-full rounded-3xl bg-white/10 p-6 shadow-2xl shadow-slate-900/40 backdrop-blur-xl sm:p-8">
      <header className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/70">
            Current weather
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            {city}
          </h2>
        </div>
        <div className="rounded-2xl bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white/80">
          {description}
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:items-center">
        <div className="sm:col-span-2">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/70">
            Temperature
          </p>
          <p className="mt-1 text-5xl font-semibold sm:text-6xl">
            {Math.round(temperature)}°
            <span className="text-3xl align-top text-white/70">C</span>
          </p>
          <p className="mt-2 text-sm text-white/80">
            Feels like {Math.round(feelsLike)}°C
          </p>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl bg-black/10 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/70">Humidity</span>
            <span className="font-semibold">{humidity}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-cyan-300"
              style={{ width: `${humidity}%` }}
            />
          </div>
          <p className="text-xs text-white/70">
            Data provided by OpenWeatherMap.
          </p>
        </div>
      </div>
    </section>
  );
}

