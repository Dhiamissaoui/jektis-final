import { useRef, useState } from 'react';

export default function Carousel({ images, alt }) {
  const list = images.length ? images : ['/car.svg'];
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const start = useRef(null);

  const go = (i) => setIndex((i + list.length) % list.length);

  const down = (e) => {
    start.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => start.current !== null && setDrag(e.clientX - start.current);
  const up = () => {
    if (Math.abs(drag) > 50) go(index + (drag < 0 ? 1 : -1));
    start.current = null;
    setDrag(0);
  };

  return (
    <div className="carousel">
      <div className="viewport" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <div className="track" style={{
          transform: `translateX(calc(${-index * 100}% + ${drag}px))`,
          transition: drag ? 'none' : 'transform .3s',
        }}>
          {list.map((src, i) => <img key={i} src={src} alt={`${alt} ${i + 1}`} draggable="false" />)}
        </div>
      </div>
      {list.length > 1 && (
        <div className="controls">
          <button className="ghost" onClick={() => go(index - 1)}>Previous</button>
          <span>{index + 1} / {list.length}</span>
          <button className="ghost" onClick={() => go(index + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
