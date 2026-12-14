"use client";

import { useState } from "react";
import { navigation } from "@/data/portfolio";
import Link from "next/link";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 -mx-5 bg-gray-950/90 px-5 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between py-5">
        <Link
          href="#section-header"
          className="text-xl font-semibold tracking-wide sm:text-2xl"
        >
          <span className="text-blue-500">S</span>ayeedul{" "}
          <span className="text-blue-500">I</span>slam{" "}
          <span className="text-blue-500">T</span>alukder
        </Link>

        <button
          type="button"
          className="rounded border border-gray-700 px-3 py-2 text-sm md:hidden"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <div
          className={`${menuOpen ? "block" : "hidden"} w-full pt-4 md:block md:w-auto`}
        >
          <ul className="flex flex-col gap-2 rounded-lg border border-gray-800 bg-gray-900 p-4 md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 text-gray-200 transition hover:text-blue-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
