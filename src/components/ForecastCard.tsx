import type { DailyForecast, TemperatureUnit } from '../types/weather';
import { formatDateLabel, formatDayLabel, formatTemperature, getWeatherCondition, getWeatherEmoji } from '../utils/weatherUtils';

interface ForecastCardProps {
  forecast: DailyForecast;
  unit: TemperatureUnit;
  index: number;
}

export default function ForecastCard({ forecast, unit, index }: ForecastCardProps) {
  return (
    <div className="flex flex-col items-center rounded-xl bg-white p-4 text-center shadow-sm ring-1 ring-slate-100 transition hover:shadow-md">
      <p className="font-medium text-slate-700">{formatDayLabel(forecast.date, index)}</p>
      <p className="text-xs text-slate-400">{formatDateLabel(forecast.date)}</p>

      <span className="my-3 text-3xl">{getWeatherEmoji(forecast.weatherCode)}</span>

      <p className="mb-2 text-xs text-slate-500">{getWeatherCondition(forecast.weatherCode)}</p>

      <div className="flex items-center gap-2 text-sm">
        <span className="font-semibold text-slate-800">
          {formatTemperature(forecast.maxTemp, unit)}
        </span>
        <span className="text-slate-400">{formatTemperature(forecast.minTemp, unit)}</span>
      </div>
    </div>
  );
}
