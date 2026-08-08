import type { DailyForecast, TemperatureUnit } from '../types/weather';
import ForecastCard from './ForecastCard';

interface ForecastProps {
  daily: DailyForecast[];
  unit: TemperatureUnit;
}

export default function Forecast({ daily, unit }: ForecastProps) {
  return (
    <div>
      <h3 className="mb-3 text-lg font-semibold text-slate-700">7-Day Forecast</h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {daily.map((day, index) => (
          <ForecastCard key={day.date} forecast={day} unit={unit} index={index} />
        ))}
      </div>
    </div>
  );
}
