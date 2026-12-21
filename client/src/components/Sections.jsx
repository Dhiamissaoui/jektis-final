import Reveal from './Reveal';
import { PHONE } from '../utils/contacts';

export function BrandStrip({ brands }) {
  if (!brands.length) return null;
  const items = Array.from({ length: Math.ceil(10 / brands.length) }, () => brands).flat();
  return (
    <div className="overflow-hidden bg-brand py-3" aria-hidden="true">
      <div className="flex w-max animate-slide">
        {[...items, ...items].map((b, i) => <span key={i} className="px-8 font-display text-lg font-extrabold">{b}</span>)}
      </div>
    </div>
  );
}

const steps = [
  ['1. Pick a car', 'Filter by brand, price, year and mileage.'],
  ['2. Send a message', 'One tap opens WhatsApp with the car details ready.'],
  ['3. Visit the showroom', 'Come see it in Borj Louzir.'],
];

export function Steps() {
  return (
    <section className="mt-16">
      <h2 className="mb-6 text-center text-3xl">How to get your car</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map(([title, text], i) => (
          <Reveal key={title} delay={i * 120}>
            <div className="h-full rounded-3xl bg-white p-6 shadow-md shadow-ink/5 transition hover:-translate-y-1">
              <h3 className="text-lg text-brand">{title}</h3>
              <p className="mt-2 text-slate-600">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="mt-8 flex flex-col items-center gap-4 rounded-3xl bg-ink p-8 text-center text-white">
          <h2>Have a question about a car?</h2>
          <a className="btn" href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer">Message the showroom</a>
        </div>
      </Reveal>
    </section>
  );
}
