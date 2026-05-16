import { Station, AirQuality } from '../types';

export const mockStations: any[] = [
  // pm25 до кожної станції для роботи кольорових маркерів та фільтру
  { id: '1', name: 'Станція Яблуня-колонія', lat: 51.5450, lng: 33.3800, type: 'Фонова (парк)', pm25: 8 },   // зелений
  { id: '2', name: 'Станція Залізничний вокзал', lat: 51.5489, lng: 33.3860, type: 'Транспортна', pm25: 25 },  // червоний
  { id: '3', name: 'Станція Центр (Музей)', lat: 51.5518, lng: 33.3763, type: 'Міська', pm25: 14 },        // помаранчевий
  { id: '4', name: 'Станція Вулиця Франка', lat: 51.5633, lng: 33.3824, type: 'Житлова', pm25: 18 },       // помаранчевий
  { id: '5', name: 'Станція Дубовицька криниця', lat: 51.5600, lng: 33.3900, type: 'Рекреаційна', pm25: 9 }  // зелений
];

export const mockStats: AirQuality = {
  pm25: 12.4, 
  pm10: 18.1,
  no2: 8.5
};

import { Measurement } from '../types';

export const mockHistory: Measurement[] = [
  { date: '2026-04-28', time: '08:00', indicators: { pm25: 11.0, pm10: 16.5, no2: 7.0 } },
  { date: '2026-04-28', time: '14:00', indicators: { pm25: 14.2, pm10: 19.1, no2: 9.2 } },
  { date: '2026-04-29', time: '09:00', indicators: { pm25: 12.5, pm10: 17.0, no2: 8.1 } }
];