import Link from 'next/link';

export default function GuidePage() {
  return (
    <div>
      <Link href="/" style={{ color: '#2e7d32', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Назад на головну</Link>
      <h2>Довідник типів забруднювачів</h2>
      <ul>
        <li><strong>PM2.5:</strong> дрібні частинки (до 2.5 мкм).</li>
        <li><strong>PM10:</strong> більші частинки пилу (до 10 мкм).</li>
        <li><strong>NO2:</strong> діоксид азоту.</li>
      </ul>
    </div>
  );
}