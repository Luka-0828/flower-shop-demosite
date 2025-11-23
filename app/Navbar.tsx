"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/#home" },
    { name: "Bouquets", href: "/#bouquets" },
    { name: "Testimonials", href: "/#testimonials" },
    { name: "Q&A", href: "/#faq" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#faf8f7]/90 backdrop-blur border-b border-[#e6ddd8]">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <a href="/#home" className="text-2xl tracking-wide text-[#b88c74]">
          Bloom Atelier
        </a>

        <nav className="hidden md:flex gap-8 text-lg">
          {links.map(link => (
            <a key={link.name} href={link.href} className="text-[#6d5e57] hover:text-[#b88c74]">
              {link.name}
            </a>
          ))}
        </nav>

        <button onClick={() => setOpen(!open)} className="md:hidden text-3xl text-[#b88c74]">
          {open ? "×" : "≡"}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#faf8f7] border-t border-[#e6ddd8] px-6 py-4 space-y-4">
          {links.map(link => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-xl text-[#6d5e57] border-b border-[#e6ddd8] pb-2"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}