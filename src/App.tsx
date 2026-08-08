import { useState } from 'react';
import { CloudSun, Loader2, AlertTriangle, SearchX } from 'lucide-react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import { getWeatherForCity, CityNotFoundError } from './services/weatherApi';
import type { TemperatureUnit, WeatherState } from './types/weather';

export default function App() {
  const [weatherState, setWeatherState] = useState<WeatherState>({ status: 'idle' });
  const [unit, setUnit] = useState<TemperatureUnit>('celsius');

  async function handleSearch(city: string) {
    setWeatherState({ status: 'loading' });

    try {
      const data = await getWeatherForCity(city);
      setWeatherState({ status: 'success', data });
    } catch (error) {
      if (error instanceof CityNotFoundError) {
        setWeatherState({ status: 'not-found' });
      } else {
        setWeatherState({
          status: 'error',
          message: error instanceof Error ? error.message : 'Something went wrong.',
        });
      }
    }
  }

  const isLoading = weatherState.status === 'loading';

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="mb-2 flex items-center justify-center gap-2 text-sky-500">
            <CloudSun size={36} />
            <h1 className="text-3xl font-bold text-slate-800">Weather App</h1>
          </div>
          <p className="text-slate-500">Search weather anywhere</p>
        </header>

        {/* Search + unit toggle */}
        <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <div className="w-full sm:max-w-md">
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          </div>
          <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <button
              onClick={() => setUnit('celsius')}
              className={`px-4 py-2 text-sm font-medium transition ${
                unit === 'celsius' ? 'bg-sky-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              °C
            </button>
            <button
              onClick={() => setUnit('fahrenheit')}
              className={`px-4 py-2 text-sm font-medium transition ${
                unit === 'fahrenheit' ? 'bg-sky-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              °F
            </button>
          </div>
        </div>

        {/* Main content area, driven by weatherState */}
        <main className="space-y-6">
          {weatherState.status === 'idle' && (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center">
              <CloudSun className="mx-auto mb-3 text-sky-400" size={48} />
              <p className="text-slate-500">
                Search for a city above to see the current weather and forecast.
              </p>
            </div>
          )}

          {weatherState.status === 'loading' && (
            <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center">
              <Loader2 className="mx-auto mb-3 animate-spin text-sky-500" size={40} />
              <p className="text-slate-500">Fetching the latest weather...</p>
            </div>
          )}

          {weatherState.status === 'not-found' && (
            <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center">
              <SearchX className="mx-auto mb-3 text-amber-500" size={40} />
              <p className="font-medium text-slate-700">City not found</p>
              <p className="mt-1 text-sm text-slate-500">
                Please check the spelling and try another city.
              </p>
            </div>
          )}

          {weatherState.status === 'error' && (
            <div className="rounded-2xl border border-red-100 bg-red-50 p-12 text-center">
              <AlertTriangle className="mx-auto mb-3 text-red-500" size={40} />
              <p className="font-medium text-red-700">Something went wrong</p>
              <p className="mt-1 text-sm text-red-500">{weatherState.message}</p>
            </div>
          )}

          {weatherState.status === 'success' && (
            <>
              <CurrentWeather weather={weatherState.data} unit={unit} />
              <Forecast daily={weatherState.data.daily} unit={unit} />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
