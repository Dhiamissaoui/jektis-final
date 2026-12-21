import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';

export default function Navbar({ user, onLogout }) {
  const [open, setOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `relative text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-200 py-1 ${
      isActive ? 'text-white' : 'text-slate-400 hover:text-white'
    } after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:bg-[#ff6b00] after:transition-transform after:duration-200 after:origin-left ${
      isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
    }`;

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-[#090d10]/95 shadow-[0_10px_35px_rgba(0,0,0,0.55)]">
        {/* Orange accent hairline */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#ff6b00] via-[#ff6b00]/35 to-transparent" />

        <div className="mx-auto flex h-[76px] w-full max-w-[1320px] items-center justify-between px-5 sm:px-6 lg:px-8">
          {/* LEFT: Logo */}
          <Link
            to="/"
            className="group flex items-center shrink-0"
            aria-label="Jektis Auto"
            onClick={() => setOpen(false)}
          >
            <span className="rounded-full p-0.5 ring-1 ring-[#ff6b00]/40 transition-all duration-300 group-hover:ring-[#ff6b00] group-hover:shadow-[0_0_22px_rgba(255,107,0,0.45)]">
              <Logo className="h-10 sm:h-11 w-auto rounded-full" />
            </span>
          </Link>

          {/* RIGHT: Desktop Links + Auth */}
          <div className="hidden md:flex items-center gap-7">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            {user?.role === 'admin' && (
              <NavLink to="/admin" className={navLinkClass}>
                Dashboard
              </NavLink>
            )}

            {user && (
              <span className="max-w-[160px] truncate text-xs font-semibold tracking-wider uppercase text-slate-200 bg-[#284555]/40 border border-[#284555]/70 px-3.5 py-1.5 rounded-full">
                Hi, {user.name}
              </span>
            )}

            {user ? (
              <button
                onClick={onLogout}
                className="rounded-full border border-white/15 bg-white/[0.06] px-5 py-2 text-xs font-bold tracking-wider uppercase text-slate-200 transition hover:border-[#ff6b00]/60 hover:text-white hover:shadow-[0_0_18px_rgba(255,107,0,0.25)]"
              >
                Sign out
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/signin"
                  className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-300 hover:text-white transition-colors px-2 py-2"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="rounded-full border border-[#ff6b00]/70 bg-[#ff6b00]/10 px-5 py-2 text-xs font-bold tracking-wider uppercase text-white transition-all duration-200 hover:bg-[#ff6b00] hover:text-[#090d10] hover:border-[#ff6b00] hover:shadow-[0_8px_24px_rgba(255,107,0,0.45)]"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold tracking-wider uppercase text-white"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
            <span className="text-[#ff6b00]">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer — solid, stacked below navbar, no overlap */}
      {open && (
        <div
          className="md:hidden fixed inset-x-0 top-[76px] bottom-0 z-[45] bg-black/60"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {open && (
        <div className="md:hidden fixed inset-x-0 top-[76px] z-[50] border-b border-white/10 bg-[#090d10] px-5 py-5 shadow-2xl">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-1">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-slate-200 hover:bg-white/[0.05] hover:text-[#ff6b00]"
            >
              Home
            </Link>

            {user?.role === 'admin' && (
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-slate-200 hover:bg-white/[0.05] hover:text-[#ff6b00]"
              >
                Dashboard
              </Link>
            )}

            <div className="my-3 h-px bg-white/10" />

            {user ? (
              <div className="flex flex-col gap-3">
                <span className="px-3 text-xs font-semibold tracking-wider uppercase text-slate-400">
                  Hi, {user.name}
                </span>
                <button
                  onClick={() => {
                    setOpen(false);
                    onLogout();
                  }}
                  className="w-full rounded-full border border-white/15 bg-white/[0.06] py-3 text-xs font-bold tracking-wider uppercase text-white"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <Link
                  to="/signin"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-full border border-white/15 bg-white/[0.06] py-3 text-center text-xs font-bold tracking-wider uppercase text-white"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-full bg-[#ff6b00] py-3 text-center text-xs font-bold tracking-wider uppercase text-[#090d10]"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}