'use client';

import { Shield, Zap, Lock, Globe } from 'lucide-react';

interface HeroSectionProps {
  onGetStarted: () => void;
  onViewPlans: () => void;
}

const stats = [
  { value: '50+', label: 'Серверов' },
  { value: '99.9%', label: 'Uptime' },
  { value: '10Gbps', label: 'Скорость' },
  { value: '256bit', label: 'Шифрование' },
];

const features = [
  { icon: Lock, label: 'AES-256 шифрование' },
  { icon: Zap, label: 'Молниеносная скорость' },
  { icon: Globe, label: '50+ стран' },
];

export default function HeroSection({ onGetStarted, onViewPlans }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-dvh flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center"
    >
      {/* Badge */}
      <div
        className="animate-fade-in-up opacity-0 inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 text-sm text-white/80 border border-white/10"
        style={{ animationFillMode: 'forwards' }}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        Защити своё соединение прямо сейчас
      </div>

      {/* Heading */}
      <h1
        className="animate-fade-in-up opacity-0 delay-100 font-bold leading-tight mb-6 max-w-5xl"
        style={{
          fontSize: 'clamp(2.5rem, 7vw, 6rem)',
          animationFillMode: 'forwards',
        }}
      >
        <span className="text-white">Secure Your Internet</span>
        <br />
        <span className="gradient-text">with Boost Cartel</span>
      </h1>

      {/* Subheading */}
      <p
        className="animate-fade-in-up opacity-0 delay-200 text-white/60 max-w-2xl mb-10"
        style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          lineHeight: 1.7,
          animationFillMode: 'forwards',
        }}
      >
        Премиальный VPN-сервис с военным шифрованием. Полная анонимность, максимальная скорость и
        защита на всех ваших устройствах.
      </p>

      {/* Feature pills */}
      <div
        className="animate-fade-in-up opacity-0 delay-300 flex flex-wrap justify-center gap-3 mb-10"
        style={{ animationFillMode: 'forwards' }}
      >
        {features.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-white/80"
          >
            <Icon className="w-4 h-4 text-blue-400" />
            {label}
          </div>
        ))}
      </div>

      {/* CTA Buttons */}
      <div
        className="animate-fade-in-up opacity-0 delay-400 flex flex-col sm:flex-row gap-4 mb-16 w-full max-w-sm sm:max-w-none sm:w-auto"
        style={{ animationFillMode: 'forwards' }}
      >
        <button
          onClick={onGetStarted}
          className="btn-primary relative z-10 px-8 py-4 rounded-2xl text-base font-semibold min-w-[200px] text-center"
          aria-label="Начать использование VPN"
        >
          <span className="relative z-10">Начать — от 30₽/мес</span>
        </button>
        <button
          onClick={onViewPlans}
          className="btn-secondary px-8 py-4 rounded-2xl text-base font-medium min-w-[160px] text-center"
          aria-label="Посмотреть тарифы"
        >
          Тарифы
        </button>
      </div>

      {/* Stats */}
      <div
        className="animate-fade-in-up opacity-0 delay-500 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full max-w-2xl"
        style={{ animationFillMode: 'forwards' }}
      >
        {stats.map(({ value, label }) => (
          <div key={label} className="glass rounded-2xl p-4 text-center card-hover">
            <div
              className="font-bold gradient-text mb-1"
              style={{ fontSize: 'clamp(1.25rem, 3vw, 1.75rem)' }}
            >
              {value}
            </div>
            <div className="text-white/50 text-xs sm:text-sm">{label}</div>
          </div>
        ))}
      </div>

      {/* Shield visual */}
      <div
        className="animate-fade-in opacity-0 delay-600 absolute right-4 lg:right-12 top-1/2 -translate-y-1/2 hidden xl:block pointer-events-none"
        style={{ animationFillMode: 'forwards' }}
      >
        <div className="relative">
          <div className="w-80 h-80 2xl:w-96 2xl:h-96 rounded-full glass flex items-center justify-center glow-blue">
            <div className="w-56 h-56 2xl:w-64 2xl:h-64 rounded-full glass-strong flex items-center justify-center">
              <Shield
                className="w-28 h-28 2xl:w-36 2xl:h-36 text-blue-400 animate-pulse-glow"
                strokeWidth={1}
              />
            </div>
          </div>
          {/* Rotating ring */}
          <div
            className="absolute inset-0 rounded-full border border-blue-500/20 animate-spin-slow"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0%, rgba(79,142,255,0.15) 30%, transparent 60%)',
            }}
          />
        </div>
      </div>

      {/* Scroll hint */}
      <div
        className="animate-fade-in opacity-0 delay-700 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ animationFillMode: 'forwards' }}
      >
        <span className="text-white/30 text-xs uppercase tracking-widest">Прокрутите вниз</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
