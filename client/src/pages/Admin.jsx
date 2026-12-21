import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import CarForm from '../components/CarForm';
import Logo from '../components/Logo';

const money = (n) => `${Math.round(n).toLocaleString()} TND`;

export default function Admin() {
  const [cars, setCars] = useState([]);
  const [editing, setEditing] = useState(null); // null: list, {}: new car, car: edit
  const [q, setQ] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const load = () => api('/cars').then(setCars).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const show = (car) => {
    setEditing(car);
    setMessage('');
    setError('');
    window.scrollTo(0, 0);
  };
  const edit = (id) => api(`/cars/${id}`).then(show).catch((e) => setError(e.message));
  const save = async (form) => {
    const id = editing._id;
    await api(`/admin/cars${id ? `/${id}` : ''}`, id ? 'PUT' : 'POST', form);
    setEditing(null);
    setMessage(id ? 'Changes saved' : 'Car added');
    load();
  };
  const remove = async (car) => {
    if (!confirm(`Remove ${car.brand} ${car.model}?`)) return;
    try {
      await api(`/admin/cars/${car._id}`, 'DELETE');
      setMessage('Car removed');
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const total = cars.reduce((sum, c) => sum + c.price, 0);
  const stats = [
    ['Cars online', cars.length],
    ['Stock value', money(total)],
    ['Average price', money(cars.length ? total / cars.length : 0)],
    ['Brands', new Set(cars.map((c) => c.brand)).size],
  ];
  const brands = Object.entries(cars.reduce((m, c) => ({ ...m, [c.brand]: (m[c.brand] || 0) + 1 }), {}))
    .sort((a, b) => b[1] - a[1]);
  const list = cars.filter((c) => `${c.brand} ${c.model}`.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <main>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          
          <h1 className="!text-3xl">Dashboard</h1>
        </div>
        {!editing && <button className="btn" onClick={() => show({})}>Add car</button>}
      </div>
      {message && <p role="status" className="mt-4 animate-up rounded-xl bg-green-100 px-4 py-3 text-green-900">{message}</p>}
      {error && <p className="error">{error}</p>}

      {editing ? (
        <CarForm key={editing._id || 'new'} car={editing._id ? editing : null} onSave={save} onCancel={() => show(null)} />
      ) : (
        <>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map(([label, value], i) => (
              <div key={label} style={{ animationDelay: `${i * 80}ms` }}
                className={`animate-up rounded-2xl p-4 shadow-md shadow-ink/5 ${i === 0 ? 'bg-ink text-white' : 'bg-white'}`}>
                <p className="text-sm opacity-70">{label}</p>
                <p className="break-words font-display text-xl font-extrabold text-brand sm:text-2xl">{value}</p>
              </div>
            ))}
          </div>

          {brands.length > 0 && (
            <section className="mt-5 rounded-2xl bg-white p-5 shadow-md shadow-ink/5">
              <h2 className="mb-3 text-lg">Cars by brand</h2>
              {brands.map(([brand, count]) => (
                <div key={brand} className="mb-2 grid grid-cols-[7rem_1fr_2rem] items-center gap-3 text-sm">
                  <span className="truncate">{brand}</span>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-brand transition-all duration-700" style={{ width: `${(count / cars.length) * 100}%` }} />
                  </div>
                  <span className="text-right font-semibold">{count}</span>
                </div>
              ))}
            </section>
          )}

          <input type="search" className="mt-6" placeholder="Search your cars" aria-label="Search your cars" value={q} onChange={(e) => setQ(e.target.value)} />
          {!list.length && <p className="mt-4">No cars to show.</p>}
          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            {list.map((c) => (
              <article key={c._id} className="flex animate-up gap-3 rounded-2xl bg-white p-3 shadow-md shadow-ink/5 transition hover:shadow-xl">
                <img src={c.images?.[0] || '/car.svg'} alt={`${c.brand} ${c.model}`} loading="lazy"
                  className={`!h-28 !w-28 shrink-0 rounded-xl bg-slate-100 sm:!w-40 ${c.images?.length ? 'object-cover' : 'object-contain p-2'}`} />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold">{c.brand} {c.model}</h3>
                  <p className="text-sm text-slate-500">{c.year}, {(c.km || 0).toLocaleString()} km</p>
                  <p className="font-extrabold text-brand">{money(c.price)}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-sm">
                    <Link className="ghost !px-3 !py-1" to={`/cars/${c._id}`}>View</Link>
                    <button className="ghost !px-3 !py-1" onClick={() => edit(c._id)}>Edit</button>
                    <button className="ghost !px-3 !py-1 text-red-700" onClick={() => remove(c)}>Remove</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  );
}