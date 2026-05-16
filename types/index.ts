// Дані про якість повітря
export interface AirQuality {
  pm25: number;
  pm10: number;
  no2: number;
}

// Інформація про моніторингову станцію
export interface Station {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: string;
}

// Часові ряди вимірювань
export interface Measurement {
  date: string;
  time: string;
  indicators: AirQuality;
}

// Структура запитів до сервера (API)
export interface ApiRequest {
  stationId?: string;
  limit?: number;
}

// Формат відповідей від сервера (API)
export interface ApiResponse<T> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
}

export interface ApiResponse<T> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
  count?: number;
}