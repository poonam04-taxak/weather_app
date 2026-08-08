import type { DailyForecast, GeoLocation, WeatherData } from '../types/weather';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

// Thrown when a city name doesn't match any known location.
export class CityNotFoundError extends Error {
  constructor(city: string) {
    super(`No results found for "${city}"`);
    this.name = 'CityNotFoundError';
  }
}

interface GeocodingResult {
  results?: Array<{
    name: string;
    country: string;
    latitude: number;
    longitude: number;
  }>;
}

interface ForecastResult {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    weather_code: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    precipitation: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}

async function geocodeCity(city: string): Promise<GeoLocation> {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to look up city location.');
  }

  const data: GeocodingResult = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new CityNotFoundError(city);
  }

  const result = data.results[0];
  return {
    name: result.name,
    country: result.country,
    latitude: result.latitude,
    longitude: result.longitude,
  };
}

async function fetchForecast(location: GeoLocation): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: 'temperature_2m,apparent_temperature,weather_code,relative_humidity_2m,wind_speed_10m,precipitation',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: '7',
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error('Failed to fetch weather data.');
  }

  const data: ForecastResult = await response.json();

  const daily: DailyForecast[] = data.daily.time.map((date, index) => ({
    date,
    weatherCode: data.daily.weather_code[index],
    maxTemp: data.daily.temperature_2m_max[index],
    minTemp: data.daily.temperature_2m_min[index],
  }));

  return {
    location,
    current: {
      temperature: data.current.temperature_2m,
      apparentTemperature: data.current.apparent_temperature,
      weatherCode: data.current.weather_code,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      precipitation: data.current.precipitation,
    },
    daily,
  };
}

// Public entry point: resolves a city name to coordinates, then fetches
// current conditions and a 7-day forecast for that location.
export async function getWeatherForCity(city: string): Promise<WeatherData> {
  const location = await geocodeCity(city);
  return fetchForecast(location);
}
