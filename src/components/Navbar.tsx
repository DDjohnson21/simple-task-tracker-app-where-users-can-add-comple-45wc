"use client";
import { useState } from "react";
import Link from "next/link";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 bg-gray-950/80 backdrop-blur-lg border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-white">ZenList</Link>
        <div className="hidden md:flex items-center gap-8 text-sm">
          <Link href="/#features" className="text-gray-400 hover:text-white transition">Features</Link>
          <Link href="/app" className="bg-teal-500 hover:bg-teal-400 text-gray-950 font-semibold px-5 py-2 rounded-lg transition">Open App</Link>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {open && <div className="md:hidden bg-gray-950 border-t border-white/5 px-6 py-4 space-y-3"><Link href="/app" className="block text-teal-400" onClick={() => setOpen(false)}>Open App</Link></div>}
    </nav>
  );
}

export default Navbar;