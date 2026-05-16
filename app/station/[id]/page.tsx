import { mockStations, mockStats } from '../../../lib/data';
import Link from 'next/link';

export default async function StationPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  // імітація затримки мережі
  await new Promise(resolve => setTimeout(resolve, 500));

  // шукаємо станцію за ID з адреси
  const station = mockStations.find(s => s.id === resolvedParams.id);

  if (!station) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Станцію не знайдено</h2>
        <Link href="/" style={{ color: '#2e7d32', textDecoration: 'underline' }}>Повернутися на головну</Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/" style={{ color: '#2e7d32', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>
        &larr; Назад до списку
      </Link>
      
      <h2>{station.name}</h2>
      <p><strong>Тип:</strong> {station.type}</p>
      <p><strong>Координати:</strong> Широта {station.lat}, Довгота {station.lng}</p>

      <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>Поточні показники (Графічно)</h3>
        
        <div style={{ marginBottom: '1rem' }}>
          <label>PM2.5 ({mockStats.pm25} мкг/м³)</label>
          <div style={{ width: '100%', backgroundColor: '#eee', height: '20px', borderRadius: '4px', marginTop: '5px' }}>
            <div style={{ width: `${(mockStats.pm25 / 25) * 100}%`, backgroundColor: '#ff9800', height: '100%', borderRadius: '4px' }}></div>
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>PM10 ({mockStats.pm10} мкг/м³)</label>
          <div style={{ width: '100%', backgroundColor: '#eee', height: '20px', borderRadius: '4px', marginTop: '5px' }}>
            <div style={{ width: `${(mockStats.pm10 / 50) * 100}%`, backgroundColor: '#4caf50', height: '100%', borderRadius: '4px' }}></div>
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>NO2 ({mockStats.no2} мкг/м³)</label>
          <div style={{ width: '100%', backgroundColor: '#eee', height: '20px', borderRadius: '4px', marginTop: '5px' }}>
            <div style={{ width: `${(mockStats.no2 / 40) * 100}%`, backgroundColor: '#2196f3', height: '100%', borderRadius: '4px' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}