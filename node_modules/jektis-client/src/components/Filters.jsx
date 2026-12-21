import { useState } from 'react';

export default function Filters({ filters, setFilters, brands, onReset }) {
  const [open, setOpen] = useState(false);
  const set = (key) => (e) => setFilters({ ...filters, [key]: e.target.value });
  const numbers = [['maxPrice', 'Max price (TND)'], ['minYear', 'Year from'], ['maxKm', 'Max mileage (km)']];

  return (
    <aside className="animate-left self-start lg:sticky lg:top-20">
      <button className="ghost w-full lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Hide filters' : 'Show filters'}
      </button>
      <div className={`${open ? 'grid' : 'hidden'} mt-3 gap-4 rounded-xl border border-line border-t-4 border-t-brand bg-white p-4 shadow-sm lg:mt-0 lg:grid`}>
        <h2 className="text-lg">Filter cars</h2>
        <label className="field">Search
          <input type="search" placeholder="Brand or model" value={filters.q} onChange={set('q')} />
        </label>
        <label className="field">Brand
          <select value={filters.brand} onChange={set('brand')}>
            <option value="">All brands</option>
            {brands.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
        {numbers.map(([key, label]) => (
          <label key={key} className="field">{label}
            <input type="number" min="0" value={filters[key]} onChange={set(key)} />
          </label>
        ))}
        <button className="ghost" onClick={onReset}>Reset filters</button>
      </div>
    </aside>
  );
}
