"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function LandingNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on scroll or anchor click
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, [menuOpen]);

  return (
    <nav className="fixed top-0 w-full px-6 py-4 flex justify-between items-center z-50 bg-white/90 backdrop-blur-md border-b border-black/5">
      <Link href="/" className="text-[22px] font-bold text-slate-900 no-underline tracking-tight">
        Mind<span className="text-mind-500">M8</span>
      </Link>

      {/* Desktop links */}
      <ul className="hidden sm:flex gap-7 items-center list-none">
        <li>
          <a href="#how-it-works" className="text-sm font-medium text-slate-500 no-underline hover:text-slate-900 transition-colors">
            How it works
          </a>
        </li>
        <li>
          <a href="#privacy" className="text-sm font-medium text-slate-500 no-underline hover:text-slate-900 transition-colors">
            Privacy
          </a>
        </li>
        <li>
          <a href="#counselors" className="text-sm font-medium text-slate-500 no-underline hover:text-slate-900 transition-colors">
            For counselors
          </a>
        </li>
        <li>
          <Link
            href="/app"
            className="text-sm font-semibold text-white bg-mind-500 px-5 py-2 rounded-lg no-underline hover:bg-mind-600 transition-colors"
          >
            Try MindM8
          </Link>
        </li>
      </ul>

      {/* Hamburger button (mobile) */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="sm:hidden flex flex-col justify-center gap-[5px] w-8 h-8 bg-transparent border-none cursor-pointer p-1"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <span
          className={`block h-[2px] w-full bg-slate-700 rounded transition-all duration-200 ${
            menuOpen ? "rotate-45 translate-y-[7px]" : ""
          }`}
        />
        <span
          className={`block h-[2px] w-full bg-slate-700 rounded transition-all duration-200 ${
            menuOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block h-[2px] w-full bg-slate-700 rounded transition-all duration-200 ${
            menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
          }`}
        />
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-lg sm:hidden">
          <div className="flex flex-col px-6 py-4 gap-4">
            <a
              href="#how-it-works"
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-slate-700 no-underline py-2"
            >
              How it works
            </a>
            <a
              href="#privacy"
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-slate-700 no-underline py-2"
            >
              Privacy
            </a>
            <a
              href="#counselors"
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-slate-700 no-underline py-2"
            >
              For counselors
            </a>
            <Link
              href="/app"
              className="text-base font-semibold text-white bg-mind-500 px-5 py-3 rounded-lg no-underline text-center hover:bg-mind-600 transition-colors"
            >
              Try MindM8
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
