import { useEffect, useState } from 'react';
import { api } from '../api';
import CarCard from '../components/CarCard';
import Filters from '../components/Filters';
import Reveal from '../components/Reveal';
import { BrandStrip, Steps } from '../components/Sections';

const initial = { q: '', brand: '', maxPrice: '', minYear: '', maxKm: '' };
const sorts = {
  newest: () => 0, // the API already returns newest first
  cheapest: (a, b) => a.price - b.price,
  expensive: (a, b) => b.price - a.price,
};

export default function Home() {
  const [cars, setCars] = useState([]);
  const [filters, setFilters] = useState(initial);
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/cars').then(setCars).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  const { q, brand, maxPrice, minYear, maxKm } = filters;
  const brands = [...new Set(cars.map((c) => c.brand))].sort();
  const results = cars.filter((c) =>
    `${c.brand} ${c.model}`.toLowerCase().includes(q.trim().toLowerCase()) &&
    (!brand || c.brand === brand) &&
    (!maxPrice || c.price <= Number(maxPrice)) &&
    (!minYear || c.year >= Number(minYear)) &&
    (!maxKm || (c.km || 0) <= Number(maxKm))
  ).sort(sorts[sort]);

  return (
    <>
    <header className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -right-32 -top-32 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,107,0,.55),transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-24">
        <div className="animate-left">
          <h1 className="!text-4xl md:!text-6xl">Your next car is waiting in Borj Louzir</h1>
          <p className="my-6 max-w-md text-lg text-line">Browse the showroom, filter what you like and order it on WhatsApp.</p>
          <a href="#cars" className="btn">See the cars</a>
          {cars.length > 0 && (
            <p className="mt-8 text-line">
              <strong className="font-display text-3xl text-white">{cars.length}</strong> cars and <strong className="font-display text-3xl text-white">{brands.length}</strong> brands available
            </p>
          )}
        </div>
        <div className="animate-zoom">
          <img className="aspect-[3/2] animate-float rounded-[2rem] object-cover shadow-2xl shadow-brand/30" alt="Car at Jektis Auto"
            src="/hero.jpg"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.src.endsWith('/hero.jpg')) img.src = 'https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Bayon_1X7A0844.jpg?width=960';
              else { img.onerror = null; img.src = '/car.svg'; img.style.objectFit = 'contain'; }
            }} />
        </div>
      </div>
    </header>
    <BrandStrip brands={brands} />
    <main>

      <section id="cars" className="mt-6 grid scroll-mt-20 gap-6 lg:grid-cols-[260px_1fr]">
        <Filters filters={filters} setFilters={setFilters} brands={brands} onReset={() => setFilters(initial)} />
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2>{results.length} {results.length === 1 ? 'car' : 'cars'}</h2>
            <select className="!w-auto" aria-label="Sort cars" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="cheapest">Price: low to high</option>
              <option value="expensive">Price: high to low</option>
            </select>
          </div>
          {error && <p className="error">{error}</p>}
          {loading && <p className="animate-pulse">Loading cars...</p>}
          {!loading && !error && !results.length && <p>No cars match. Try resetting the filters.</p>}
          <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
            {results.map((c, i) => <Reveal key={c._id} delay={(i % 3) * 80}><CarCard car={c} /></Reveal>)}
          </div>
        </div>
      </section>
      <Steps />
    </main>
    </>
  );
}
