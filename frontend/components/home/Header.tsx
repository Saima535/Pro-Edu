"use client";

import { useState } from "react";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 mb-6 border-b border-slate-200/80 bg-white/95 px-5 py-4 shadow-[0_12px_40px_rgba(15,23,42,0.06)] backdrop-blur-md md:px-7">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <a href="#" className="text-xl font-extrabold tracking-tight text-slate-950">
          Pro Edu
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <span className="text-lg">{menuOpen ? "✕" : "☰"}</span>
        </button>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <a href="#home" className="transition hover:text-sky-600">
            Home
          </a>
          <a href="#courses" className="transition hover:text-sky-600">
            Courses
          </a>
          <a href="#deals" className="transition hover:text-sky-600">
            Deals
          </a>
          <a href="#success" className="transition hover:text-sky-600">
            Success
          </a>
          <a href="#about" className="transition hover:text-sky-600">
            About
          </a>
        </nav>

        <a
          href="#register"
          className="inline-flex items-center justify-center rounded-full border border-sky-500 px-4 py-2 text-sm font-semibold text-sky-600 transition hover:bg-sky-50"
        >
          Register
        </a>
      </div>

      <div className={`${menuOpen ? "block" : "hidden"} md:hidden w-full`}> 
        <nav className="mt-4 space-y-2 rounded-3xl border border-slate-200 bg-white p-4 text-sm text-slate-800 shadow-lg">
          <a href="#home" onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 transition hover:bg-slate-50">
            Home
          </a>
          <a href="#courses" onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 transition hover:bg-slate-50">
            Courses
          </a>
          <a href="#deals" onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 transition hover:bg-slate-50">
            Deals
          </a>
          <a href="#success" onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 transition hover:bg-slate-50">
            Success
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 transition hover:bg-slate-50">
            About
          </a>
          <a
            href="#register"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
          >
            Register
          </a>
        </nav>
      </div>
    </header>
  );
}
