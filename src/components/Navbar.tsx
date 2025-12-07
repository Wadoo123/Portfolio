// src/components/Navbar.tsx
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl">
      <div
        className="
          bg-white/10 
          backdrop-blur-xl
          border border-white/20
          shadow-lg
          px-6 py-3
          rounded-full
          flex items-center justify-between
        "
      >
        {/* BRAND */}
        <h1 className="text-xl font-bold font-poppins">Shinzaii</h1>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-6 text-md">
          <li>
            <a href="#home" className="hover:text-blue-400 font-poppins">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-400 font-poppins">
              About
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-blue-400 font-poppins">
              Project
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-blue-400 font-poppins">
              Contact
            </a>
          </li>
        </ul>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1"
        >
          <span className="w-6 h-[3px] bg-white"></span>
          <span className="w-6 h-[3px] bg-white"></span>
          <span className="w-6 h-[3px] bg-white"></span>
        </button>
      </div>

      {/* MOBILE MENU FLOATING DROPDOWN */}
      {open && (
        <ul
          className="
            md:hidden 
            mt-3 
            bg-white/10 
            backdrop-blur-xl 
            border border-white/20 
            px-6 py-4 
            rounded-2xl 
            shadow-lg 
            text-lg 
            flex flex-col 
            gap-4
          "
        >
          <li>
            <a href="#home" onClick={() => setOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={() => setOpen(false)}>
              About
            </a>
          </li>
          <li>
            <a href="#project" onClick={() => setOpen(false)}>
              Project
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setOpen(false)}>
              Contact
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}
