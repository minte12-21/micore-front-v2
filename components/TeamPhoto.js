'use client';
import { useState } from 'react';

// Shows the photo; if the file is missing, shows the first letter of the name.
export default function TeamPhoto({ src, name, className = '' }) {
  const [bad, setBad] = useState(false);
  return (
    <span className={`tphoto ${className}`}>
      {bad ? <b>{name[0]}</b> : <img src={src} alt={name} onError={() => setBad(true)} />}
    </span>
  );
}
