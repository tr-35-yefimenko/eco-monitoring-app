'use client';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete (L.Icon.Default.prototype as any)._getIconUrl;

const getMarkerIcon = (pm25Value: number) => {
  let color = 'green'; // за замовчуванням зелений
  if (pm25Value > 20) {
    color = 'red'; // високе забруднення
  } else if (pm25Value > 10) {
    color = 'orange'; // середнє
  }

  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
};

export default function MapComponent({ onSelect, stations }: { onSelect: (name: string) => void, stations: any[] }) {
  return (
    <MapContainer center={[51.55, 33.38]} zoom={13} style={{ height: '400px', width: '100%', marginBottom: '20px' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {stations.map((station) => (
        <Marker
          key={station.id}
          position={[station.lat, station.lng]}
          icon={getMarkerIcon(station.pm25)} // Викликаємо функцію для кольору
          eventHandlers={{ click: () => onSelect(station.name) }}
        >
          <Popup>
            <b>{station.name}</b><br/>
            Рівень PM2.5: {station.pm25}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}