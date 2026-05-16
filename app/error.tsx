'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '72px', margin: 0, color: '#e53e3e' }}>500</h1>
      <h2>Помилка сервера</h2>
      <p>Щось пішло не так: {error.message}</p>
      <button onClick={reset} style={{ padding: '10px 20px', cursor: 'pointer' }}>
        Спробувати знову
      </button>
    </div>
  );
}