import { PHONE } from './contacts';

export const whatsapp = (c) => `https://wa.me/${PHONE}?text=${encodeURIComponent(
  `Hello Jektis Auto, I'm interested in this car:\n${c.brand} ${c.model} (${c.year})\nMileage: ${c.km || 0} km\nPrice: ${c.price} TND\nLink: ${location.origin}/cars/${c._id}\nIs it still available?`
)}`;
