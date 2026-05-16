'use client';
import BuggyButton from '../components/BuggyButton';
import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { mockStations } from '../lib/data';

const Map = dynamic(() => import('../components/Map'), {
  ssr: false,
  loading: () => <div style={{ height: '400px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Завантаження карти...</div>
});

const ChartsComponent = dynamic(() => import('../components/Charts'), {
  loading: () => <div style={{ padding: '20px' }}>Завантаження графіків...</div>
});

export default function Home() {
  const [selectedStation, setSelectedStation] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');

  const handleStationSelect = useCallback((stationId: string | null) => {
    setSelectedStation(stationId);
    if (stationId && typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'view_station', { station_id: stationId });
    }
  }, []);

  const handleFilterChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setFilter(val);
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'use_filter', { filter_value: val });
    }
  }, []);

  const handleExport = useCallback(() => {
    const csv = filteredStations.map((s: any) =>
      `${s.id},${s.name},${s.lat},${s.lng},${s.type},${s.pm25}`
    ).join('\n');
    const blob = new Blob([`id,name,lat,lng,type,pm25\n${csv}`], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'stations.csv';
    a.click();
    URL.revokeObjectURL(url);
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'export_data', { format: 'csv' });
    }
  }, []);

  const filteredStations = mockStations.filter((station: any) => {
    if (filter === 'clean') return station.pm25 <= 15;
    if (filter === 'dirty') return station.pm25 > 15;
    return true;
  });

  return (
    <div style={{ padding: '20px' }}>
      <h1>Екомоніторинг станцій</h1>
      <div style={{ marginBottom: '15px' }}>
        <label><b>Фільтр станцій: </b></label>
        <select onChange={handleFilterChange} style={{ padding: '5px' }}>
          <option value="all">Показати всі</option>
          <option value="clean">Тільки чисті (PM2.5 до 15)</option>
          <option value="dirty">Забруднені (PM2.5 більше 15)</option>
        </select>
      </div>
      <Map onSelect={handleStationSelect} stations={filteredStations} />
      <button
        onClick={() => handleStationSelect(null)}
        style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer', background: '#e0e0e0', border: 'none', borderRadius: '5px' }}
      >
        Скинути вибір
      </button>
      <ChartsComponent station={selectedStation} />
      <button
        onClick={handleExport}
        style={{ marginBottom: '20px', marginRight: '10px', padding: '10px 20px', cursor: 'pointer', background: '#38a169', color: 'white', border: 'none', borderRadius: '5px' }}
      >
        Експортувати CSV
      </button>
      <BuggyButton />
    </div>
  );
}