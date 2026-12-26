
"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Trainers", "#trainers"],
  ["Blog", "#blog"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <a href="#home" className="nav-logo">
        FITBEGIN
      </a>

      <nav className={`nav-links ${open ? "nav-open" : ""}`}>
        {links.map(([name, href]) => (
          <a key={name} href={href} onClick={() => setOpen(false)}>
            {name}
          </a>
        ))}
      </nav>

      <a href="#contact" className="nav-cta">
        MEMBERSHIP <ArrowUpRight size={15} />
      </a>

      <button
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
