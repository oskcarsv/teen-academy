"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Cursos", href: "#cursos" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Para padres", href: "#padres" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-colors duration-200 ${
        scrolled ? "bg-secondary-900 shadow-lg" : "bg-secondary-900/95"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link href="/" className="font-display text-lg font-extrabold text-white tracking-tight">
          Teen<span className="text-accent-400">Academy</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-[13px] font-medium text-secondary-400 transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="text-[13px] font-medium text-secondary-300 transition-colors hover:text-white">
            Acceder
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-primary-500 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-primary-600"
          >
            Empieza gratis
          </Link>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="text-white md:hidden" aria-label="Menu">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-secondary-700 bg-secondary-900 px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-sm text-secondary-300">
                {l.label}
              </a>
            ))}
            <hr className="border-secondary-700" />
            <Link href="/login" className="text-sm text-white">Acceder</Link>
            <Link href="/register" className="rounded-lg bg-primary-500 py-2.5 text-center text-sm font-semibold text-white">
              Empieza gratis
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
