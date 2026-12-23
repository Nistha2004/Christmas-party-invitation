'use client';
import { useEffect, useState } from 'react';

const START = new Date('2026-12-24T19:30:00+05:30').getTime();
const snow = Array.from({ length: 45 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  width: 4 + (i % 4) * 2,
  height: 4 + (i % 4) * 2,
  animationDuration: `${7 + (i % 7)}s`,
  animationDelay: `-${(i * 1.3) % 13}s`,
}));
const balls = ['#b12f3a', '#e0a32e', '#2f8a5b', '#b12f3a', '#e0a32e'];

function Countdown() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now === null) return <div className="count" />;
  const s = Math.floor((START - now) / 1000);
  if (s <= 0) return <p className="count">The party has begun!</p>;
  const parts = [['days', s / 86400], ['hours', (s / 3600) % 24], ['mins', (s / 60) % 60], ['secs', s % 60]];
  return (
    <div className="count">
      {parts.map(([label, v]) => (
        <span key={label}><b>{Math.floor(v)}</b>{label}</span>
      ))}
    </div>
  );
}

function Tree() {
  return (
    <svg className="tree" viewBox="0 0 200 220" aria-hidden="true">
      <rect x="88" y="180" width="24" height="30" rx="3" fill="#8a5a3b" />
      <path d="M100 30 150 95H125L165 145H135L180 190H20L65 145H35L75 95H50Z" fill="#2f8a5b" />
      {[[100,70],[82,105],[122,120],[70,160],[108,155],[145,172],[95,128],[50,178]].map(([x, y], i) => (
        <circle key={i} className="light" cx={x} cy={y} r="6" fill={i % 2 ? '#ffd35a' : '#ff6b6b'} style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      <path className="star" d="M100 6l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#f2b631" />
    </svg>
  );
}

export default function Page() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="snow" aria-hidden="true">{snow.map((style, i) => <i key={i} style={style} />)}</div>
      <main>
        <div className="baubles" aria-hidden="true">
          {balls.map((c, i) => <i key={i} style={{ '--c': c, '--len': `${30 + (i % 3) * 22}px`, animationDelay: `-${i * 0.7}s` }} />)}
        </div>
        <Tree />
        <h1>Christmas Party</h1>
        <p>Come celebrate Christmas Eve with us!</p>
        <p className="date">Thursday, 24 December 2026<br />7:30 pm onwards</p>
        <Countdown />
        <section className="details">
          <div><h2>Venue</h2><p>J01, 4th floor, Jesmine Block<br />Syndicate Orchid</p></div>
          <div><h2>Dining</h2><p>À la carte: order whatever you like.</p></div>
          <div><h2>Drinks</h2><p>BYOB: bring your own bottle.</p></div>
        </section>
        <button className={open ? 'gift open' : 'gift'} onClick={() => setOpen(!open)} aria-expanded={open}>
          <span className="box" aria-hidden="true">🎁</span>
          {open ? 'Secret Santa! Bring one wrapped gift under ₹200 and keep your pick a secret.' : 'Tap to open your surprise'}
        </button>
        <p>See you there, and merry Christmas!</p>
      </main>
    </>
  );
}
