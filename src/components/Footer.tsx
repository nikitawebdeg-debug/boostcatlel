'use client';

import { Shield } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <span className="font-bold text-xs tracking-wider text-white uppercase">Boost </span>
            <span className="font-bold text-xs tracking-widest gradient-text uppercase">Cartel</span>
          </div>
        </div>

        {/* Links */}
        <nav className="flex items-center gap-6" aria-label="Ссылки в подвале">
          {['Политика конфиденциальности', 'Условия использования', 'Поддержка'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-white/40 hover:text-white/70 text-xs transition-colors"
              onClick={(e) => e.preventDefault()}
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-white/30 text-xs">
          © {year} Boost Cartel. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
