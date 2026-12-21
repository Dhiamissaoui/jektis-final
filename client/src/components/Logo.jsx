import { useState } from 'react';

const files = ['/logo.png', '/logo.jpg', '/logo.jpeg', '/logo.webp', '/logo.svg'];

export default function Logo({ className = '' }) {
  const [index, setIndex] = useState(0);

  if (index >= files.length) {
    return (
      <span
        style={{
          fontSize: '1.25rem',
          fontWeight: 800,
          color: '#ff6b00',
          letterSpacing: '-0.02em',
        }}
      >
        Jektis Auto
      </span>
    );
  }

  return (
    <img
      src={files[index]}
      alt="Jektis Auto"
      style={{
        height: '52px',
        width: 'auto',
        borderRadius: '50%',
        display: 'block',
      }}
      onError={() => setIndex((i) => i + 1)}
    />
  );
}