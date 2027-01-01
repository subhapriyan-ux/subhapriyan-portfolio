
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Code2,
} from "lucide-react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <Link
        href="#home"
        className="nav-logo"
        onClick={() => setMenuOpen(false)}
      >
        <span className="logo-icon">
          <Code2 size={21} />
        </span>

        SUBHA<span className="logo-dot">.</span>
      </Link>

      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <Link
        href="#contact"
        className="nav-cta"
        onClick={() => setMenuOpen(false)}
      >
        Let's Talk <ArrowUpRight size={17} />
      </Link>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
