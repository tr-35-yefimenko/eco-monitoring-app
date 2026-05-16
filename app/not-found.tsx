export default function NotFound() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '72px', margin: 0, color: '#e53e3e' }}>404</h1>
      <h2>Сторінку не знайдено</h2>
      <p>Схоже, що такої сторінки не існує або вона була переміщена.</p>
      <a href="/" style={{ color: '#3182ce' }}>← Повернутися на головну</a>
    </div>
  );
}