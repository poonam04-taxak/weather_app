import { Droplets, Wind, CloudRain } from 'lucide-react';
import type { TemperatureUnit, WeatherData } from '../types/weather';
import { formatTemperature, getWeatherCondition, getWeatherEmoji } from '../utils/weatherUtils';

interface CurrentWeatherProps {
  weather: WeatherData;
  unit: TemperatureUnit;
}

export default function CurrentWeather({ weather, unit }: CurrentWeatherProps) {
  const { location, current } = weather;

  return (
    <div className="rounded-2xl bg-gradient-to-br from-sky-500 to-sky-600 p-6 text-white shadow-md sm:p-8">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold">
            {location.name}, <span className="text-sky-100">{location.country}</span>
          </h2>
          <p className="mt-1 text-sky-100">{getWeatherCondition(current.weatherCode)}</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-5xl">{getWeatherEmoji(current.weatherCode)}</span>
          <span className="text-5xl font-bold">
            {formatTemperature(current.temperature, unit)}
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-sky-400/40 pt-6 sm:grid-cols-4">
        <div>
          <p className="text-sm text-sky-100">Feels like</p>
          <p className="text-lg font-medium">
            {formatTemperature(current.apparentTemperature, unit)}
          </p>
        </div>
        <div>
          <p className="flex items-center gap-1 text-sm text-sky-100">
            <Droplets size={14} /> Humidity
          </p>
          <p className="text-lg font-medium">{Math.round(current.humidity)}%</p>
        </div>
        <div>
          <p className="flex items-center gap-1 text-sm text-sky-100">
            <Wind size={14} /> Wind
          </p>
          <p className="text-lg font-medium">{Math.round(current.windSpeed)} km/h</p>
        </div>
        <div>
          <p className="flex items-center gap-1 text-sm text-sky-100">
            <CloudRain size={14} /> Precipitation
          </p>
          <p className="text-lg font-medium">{current.precipitation} mm</p>
        </div>
      </div>
    </div>
  );
}
