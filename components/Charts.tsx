'use client';

import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const dataTime = [{ time: '08:00', pm25: 11, pm10: 16.5 }, { time: '14:00', pm25: 14.2, pm10: 19.1 }, { time: '20:00', pm25: 12.8, pm10: 17.5 }];
const dataCompare = [{ name: 'Яблуня', pm25: 12.4 }, { name: 'Вокзал', pm25: 15.1 }, { name: 'Центр', pm25: 14.8 }];
const dataStructure = [{ name: 'PM2.5', value: 12.4 }, { name: 'PM10', value: 18.1 }, { name: 'NO2', value: 8.5 }];
const COLORS = ['#FF8042', '#00C49F', '#0088FE'];

export default function ChartsComponent({ station }: { station: string | null }) {
  // стан для видимості ліній
  const [hiddenLines, setHiddenLines] = useState<{ [key: string]: boolean }>({});

  if (!station) return <h3>Оберіть станцію на карті, щоб побачити її графіки</h3>;

  // функція для перемикання видимості при кліку на легенду
  const handleLegendClick = (e: any) => {
    const dataKey = e.dataKey;
    setHiddenLines(prev => ({ ...prev, [dataKey]: !prev[dataKey] }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h2 style={{ color: '#00C49F' }}>Показники для станції: {station}</h2>
      
      <div style={{ border: '1px solid #ddd', padding: '10px' }}>
        <h3>Зміна у часі</h3>
        <div style={{ width: '100%', height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dataTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              {/* додаємо обробник кліку на легенду */}
              <Legend onClick={handleLegendClick} style={{ cursor: 'pointer' }} />
              
              {/* лінії з'являються/ховаються залежно від стану */}
              <Line 
                type="monotone" 
                dataKey="pm25" 
                stroke="#FF8042" 
                name="PM2.5" 
                hide={hiddenLines['pm25']} 
              />
              <Line 
                type="monotone" 
                dataKey="pm10" 
                stroke="#00C49F" 
                name="PM10" 
                hide={hiddenLines['pm10']} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ border: '1px solid #ddd', padding: '10px' }}>
        <h3>Порівняння станцій</h3>
        <div style={{ width: '100%', height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dataCompare}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="pm25" fill="#FF8042" name="PM2.5" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ border: '1px solid #ddd', padding: '10px' }}>
        <h3>Структура забруднення</h3>
        <div style={{ width: '100%', height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={dataStructure} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                {dataStructure.map((e, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}