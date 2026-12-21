import Logo from './Logo';
import { SOCIALS } from '../utils/contacts';

export default function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-brand bg-ink px-4 py-8 text-center text-white">
      <div className="mb-2 flex justify-center"><Logo className="h-12 rounded bg-white p-1" /></div>
      <p className="text-line">Borj Louzir, Tunisia</p>
      <div className="my-4 flex flex-wrap justify-center gap-3">
        {SOCIALS.map((s) => (
          <a key={s.name} href={s.url} target="_blank" rel="noreferrer"
            className="rounded-lg border border-line/40 px-4 py-2 transition hover:border-brand hover:text-brand">{s.name}</a>
        ))}
      </div>
      <p className="text-sm text-line">© {new Date().getFullYear()} Jektis Auto</p>
    </footer>
  );
}
