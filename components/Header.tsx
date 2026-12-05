"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/content";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#about", label: "About" },
    { href: "#menu", label: "Menu" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-cream/90 backdrop-blur-md border-b border-charcoal/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="font-serif text-2xl tracking-tight">
          {site.name}
        </a>

        <nav className="hidden md:flex items-center gap-10 text-sm tracking-wide">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-terracotta transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-terracotta text-cream px-5 py-2.5 rounded-full text-sm hover:bg-terracotta/90 transition-colors"
          >
            Reserve
          </a>
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-charcoal/5 bg-cream">
          <div className="px-6 py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-lg">
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="text-terracotta font-medium">
              Reserve a Table
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
