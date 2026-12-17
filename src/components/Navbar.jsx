import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Additional Work", "#additional-work"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 glass">
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[76px] flex items-center justify-between">
        <a href="#home" className="font-display text-xl font-bold text-white">
          PORTFOLIO<span className="text-sky-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="text-sm text-gray-400 hover:text-sky-400 transition-colors"
            >
              {name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[#0b1220] p-5 space-y-5">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={() => setOpen(false)}
              className="block text-gray-300 hover:text-sky-400"
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
