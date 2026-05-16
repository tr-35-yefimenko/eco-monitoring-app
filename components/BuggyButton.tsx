'use client';
import { useState } from 'react';

export default function BuggyButton() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    throw new Error('Штучна помилка для перевірки Error Boundary');
  }

  return (
    <button 
      onClick={() => setHasError(true)} 
      style={{ padding: '10px', background: 'red', color: 'white', marginTop: '20px' }}
    >
      Згенерувати помилку
    </button>
  );
}