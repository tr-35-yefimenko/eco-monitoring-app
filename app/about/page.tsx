import Link from 'next/link';

export default function AboutPage() {
  return (
    <div>
      <Link href="/" style={{ color: '#2e7d32', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Назад на головну</Link>
      <h2>Про проєкт</h2>
      <p>Система екологічного моніторингу якості повітря у м. Кролевець.</p>
    </div>
  );
}