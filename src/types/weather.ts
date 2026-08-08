// Unit system for temperature and wind speed
export type TemperatureUnit = 'celsius' | 'fahrenheit';

// Result of a geocoding lookup for a city name
export interface GeoLocation {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

// One day of forecast data
export interface DailyForecast {
  date: string;
  weatherCode: number;
  maxTemp: number;
  minTemp: number;
}

// Current weather conditions
export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  weatherCode: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
}

// Combined weather data used by the UI
export interface WeatherData {
  location: GeoLocation;
  current: CurrentWeather;
  daily: DailyForecast[];
}

// Discriminated union describing the app's data-loading state
export type WeatherState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: WeatherData }
  | { status: 'not-found' }
  | { status: 'error'; message: string };
