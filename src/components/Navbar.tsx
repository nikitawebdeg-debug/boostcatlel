'use client';

import { useState, useEffect } from 'react';
import { Shield, Menu, X } from 'lucide-react';
import clsx from 'clsx';

interface NavbarProps {
  onAuthClick: () => void;
  isLoggedIn: boolean;
  onDashboardClick: () => void;
}

export default function Navbar({ onAuthClick, isLoggedIn, onDashboardClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'О сервисе', href: '#hero' },
    { label: 'Тарифы', href: '#pricing' },
  ];

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'glass border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 group cursor-pointer"
            aria-label="Boost Cartel — главная"
          >
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 blur-md opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-sm tracking-wider text-white uppercase">Boost</span>
              <span className="font-bold text-sm tracking-widest gradient-text uppercase">Cartel</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Основная навигация">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/70 hover:text-white transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-blue-400 to-violet-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <button
                onClick={onDashboardClick}
                className="btn-primary relative z-10 px-5 py-2.5 rounded-xl text-sm font-semibold"
              >
                <span className="relative z-10">Личный кабинет</span>
              </button>
            ) : (
              <>
                <button
                  onClick={onAuthClick}
                  className="btn-secondary px-5 py-2.5 rounded-xl text-sm font-medium"
                >
                  Войти
                </button>
                <button
                  onClick={onAuthClick}
                  className="btn-primary relative z-10 px-5 py-2.5 rounded-xl text-sm font-semibold"
                >
                  <span className="relative z-10">Начать</span>
                </button>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden glass p-2 rounded-xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 glass rounded-2xl p-4 animate-fade-in">
            <nav className="flex flex-col gap-3" aria-label="Мобильная навигация">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/80 hover:text-white py-2 px-3 rounded-lg hover:bg-white/5 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="border-t border-white/10 pt-3 flex flex-col gap-2">
                {isLoggedIn ? (
                  <button
                    onClick={() => { onDashboardClick(); setMenuOpen(false); }}
                    className="btn-primary w-full py-3 rounded-xl text-sm font-semibold relative z-10"
                  >
                    <span className="relative z-10">Личный кабинет</span>
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => { onAuthClick(); setMenuOpen(false); }}
                      className="btn-secondary w-full py-3 rounded-xl text-sm font-medium"
                    >
                      Войти
                    </button>
                    <button
                      onClick={() => { onAuthClick(); setMenuOpen(false); }}
                      className="btn-primary w-full py-3 rounded-xl text-sm font-semibold relative z-10"
                    >
                      <span className="relative z-10">Начать бесплатно</span>
                    </button>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
