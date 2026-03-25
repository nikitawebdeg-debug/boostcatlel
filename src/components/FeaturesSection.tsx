'use client';

import { Shield, Zap, Globe, Lock, Eye, Server } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Военное шифрование',
    description: 'AES-256 бит — тот же стандарт, что используют спецслужбы и банки.',
    color: 'blue',
  },
  {
    icon: Zap,
    title: 'Молниеносная скорость',
    description: 'WireGuard протокол обеспечивает минимальную потерю скорости при полной защите.',
    color: 'yellow',
  },
  {
    icon: Globe,
    title: '50+ серверов',
    description: 'Серверы по всему миру — выберите оптимальный для вас регион.',
    color: 'cyan',
  },
  {
    icon: Lock,
    title: 'Kill Switch',
    description: 'Автоматически блокирует интернет при разрыве VPN-соединения.',
    color: 'violet',
  },
  {
    icon: Eye,
    title: 'Без логов',
    description: 'Строгая политика No-Log. Мы не записываем и не храним вашу активность.',
    color: 'emerald',
  },
  {
    icon: Server,
    title: 'Все платформы',
    description: 'iOS, Android, Windows, macOS, Linux, Smart TV — подключайтесь с любого устройства.',
    color: 'pink',
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  blue: { bg: 'rgba(79,142,255,0.12)', text: 'text-blue-400', border: 'rgba(79,142,255,0.25)' },
  yellow: { bg: 'rgba(251,191,36,0.12)', text: 'text-yellow-400', border: 'rgba(251,191,36,0.25)' },
  cyan: { bg: 'rgba(6,182,212,0.12)', text: 'text-cyan-400', border: 'rgba(6,182,212,0.25)' },
  violet: { bg: 'rgba(139,92,246,0.12)', text: 'text-violet-400', border: 'rgba(139,92,246,0.25)' },
  emerald: { bg: 'rgba(52,211,153,0.12)', text: 'text-emerald-400', border: 'rgba(52,211,153,0.25)' },
  pink: { bg: 'rgba(244,114,182,0.12)', text: 'text-pink-400', border: 'rgba(244,114,182,0.25)' },
};

export default function FeaturesSection() {
  return (
    <section
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
      aria-labelledby="features-title"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            id="features-title"
            className="font-bold text-white mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            Почему выбирают{' '}
            <span className="gradient-text">Boost Cartel</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto" style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)' }}>
            Мы создали VPN-сервис, который объединяет максимальную безопасность с простотой использования
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, description, color }, idx) => {
            const colors = colorMap[color];
            return (
              <div
                key={title}
                className="glass rounded-2xl p-6 card-hover animate-fade-in-up opacity-0 group"
                style={{
                  animationFillMode: 'forwards',
                  animationDelay: `${idx * 80}ms`,
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: colors.bg,
                    border: `1px solid ${colors.border}`,
                  }}
                >
                  <Icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <h3 className="text-white font-semibold mb-2 group-hover:text-white/90 transition-colors">
                  {title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
