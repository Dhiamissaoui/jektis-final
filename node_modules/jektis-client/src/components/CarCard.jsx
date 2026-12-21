import { Link } from 'react-router-dom';
import { whatsapp } from '../utils/whatsapp';

export default function CarCard({ car }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md shadow-ink/5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/20 sm:rounded-3xl">
      <Link to={`/cars/${car._id}`} className="relative block overflow-hidden bg-line/40">
        <img src={car.images?.[0] || '/car.svg'} alt={`${car.brand} ${car.model}`} loading="lazy"
          className={`aspect-[4/3] transition duration-700 group-hover:scale-110 ${car.images?.[0] ? 'object-cover' : 'object-contain p-3'}`} />
        <span className="absolute left-2 top-2 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-white">{car.year}</span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-5">
        <Link to={`/cars/${car._id}`} className="break-words font-display text-sm font-bold group-hover:text-brand sm:text-lg">{car.brand} {car.model}</Link>
        <p className="text-xs text-slate-500 sm:text-sm">{(car.km || 0).toLocaleString()} km</p>
        <p className="mt-auto border-t border-line/60 pt-3 font-display text-base font-extrabold text-brand sm:text-2xl">{car.price.toLocaleString()} TND</p>
        <a className="btn !px-2 text-sm" href={whatsapp(car)} target="_blank" rel="noreferrer">
          <span className="sm:hidden">WhatsApp</span>
          <span className="hidden sm:inline">Order on WhatsApp</span>
        </a>
      </div>
    </article>
  );
}
