import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import Carousel from '../components/Carousel';
import { whatsapp } from '../utils/whatsapp';

export default function CarDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    api(`/cars/${id}`).then(setCar).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <main><p className="error">{error}</p><Link to="/">Back to cars</Link></main>;
  if (!car) return <main><p>Loading...</p></main>;

  return (
    <main>
      <Link to="/">Back to cars</Link>
      <div className="details">
        <Carousel images={car.images} alt={`${car.brand} ${car.model}`} />
        <div>
          <h1>{car.brand} {car.model}</h1>
          <p>{car.year}, {(car.km || 0).toLocaleString()} km</p>
          <h2>{car.price.toLocaleString()} TND</h2>
          <p className="description">{car.description}</p>
          <a className="btn" href={whatsapp(car)} target="_blank" rel="noreferrer">Order on WhatsApp</a>
        </div>
      </div>
    </main>
  );
}
