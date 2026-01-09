import { useState } from "react";

import logo from "../../assets/logo.png";
const links = [
  { label: "Home", href: "#home" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#5A7863]/60 backdrop-blur text-black md:px-10 text-[12px] md:text-[14px] md-sm shadow">
      <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
        <div className="flex items-center justify-center gap-3 md:gap-5">
          <img
            src={logo}
            alt="Arwas Church of Christ Logo"
            className="w-7 h-7 md:w-10 md:h-10"
          />

          <h1 className="text-[10px] md:text-[12px] font-semibold">
            Arwas Church of Christ
          </h1>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          ☰
        </button>

        <ul className="hidden md:flex gap-4 text-[11px]">
          {links.map((link) => (
            <li key={link.href}>
              <a className="hover:text-accent" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {open && (
        <ul className="md:hidden px-4 pb-1 space-y-1 text-[9px]">
          {links.map((link) => (
            <li key={link.href}>
              <a
                className="block py-2"
                href={link.href}
                onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
