'use client';

import { useState } from 'react';
import {
  Shield, Key, Monitor, ChevronUp, Copy, Check, Eye, EyeOff,
  LogOut, Wifi, Server, Lock, Activity
} from 'lucide-react';
import { UserCredentials, PLANS, clearUser } from '@/lib/auth';
import clsx from 'clsx';

interface DashboardProps {
  user: UserCredentials;
  onLogout: () => void;
  onUpgrade: () => void;
}

export default function Dashboard({ user, onLogout, onUpgrade }: DashboardProps) {
  const [showKey, setShowKey] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const plan = PLANS[user.plan];

  const copy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {}
  };

  const handleLogout = () => {
    clearUser();
    onLogout();
  };

  const servers = [
    { country: 'Нидерланды', city: 'Амстердам', ping: 12, flag: '🇳🇱' },
    { country: 'Германия', city: 'Франкфурт', ping: 18, flag: '🇩🇪' },
    { country: 'США', city: 'Нью-Йорк', ping: 95, flag: '🇺🇸' },
    { country: 'Япония', city: 'Токио', ping: 142, flag: '🇯🇵' },
  ];

  return (
    <section
      className="relative min-h-dvh py-24 px-4 sm:px-6 lg:px-8"
      aria-labelledby="dashboard-title"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="inline-flex items-center gap-2 glass px-3 py-1.5 rounded-full mb-3 text-xs text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Подключено · Защищено
            </div>
            <h1
              id="dashboard-title"
              className="font-bold text-white"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}
            >
              Личный кабинет
            </h1>
            <p className="text-white/50 text-sm mt-1">{user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm"
            aria-label="Выйти из аккаунта"
          >
            <LogOut className="w-4 h-4" />
            Выйти
          </button>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Plan card */}
          <div className="lg:col-span-2 glass-strong rounded-3xl p-6 lg:p-8 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background: 'radial-gradient(circle at 70% 50%, rgba(139,92,246,0.3), transparent 70%)',
              }}
            />
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
                <div>
                  <p className="text-white/50 text-sm mb-1">Текущий тариф</p>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-bold text-white">{plan.name}</h2>
                    <span className="gradient-text font-bold text-xl">
                      {plan.price}₽/{plan.period}
                    </span>
                  </div>
                </div>
                {user.plan !== 'pro' && (
                  <button
                    onClick={onUpgrade}
                    className="btn-primary relative z-10 px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <ChevronUp className="w-4 h-4" />
                      Улучшить
                    </span>
                  </button>
                )}
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <StatCard
                  icon={Monitor}
                  label="Устройств"
                  value={`${plan.devices}`}
                />
                <StatCard
                  icon={Server}
                  label="Серверов"
                  value="50+"
                />
                <StatCard
                  icon={Activity}
                  label="Uptime"
                  value="99.9%"
                />
              </div>

              {/* VPN Key */}
              <div className="glass rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Key className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-white/70">VPN Ключ</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <code
                    className={clsx(
                      'text-xs sm:text-sm flex-1 truncate transition-all duration-300',
                      showKey ? 'text-white/90 font-mono' : 'text-white/30 tracking-widest'
                    )}
                  >
                    {showKey ? user.vpnKey : '•'.repeat(32)}
                  </code>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => setShowKey(!showKey)}
                      className="glass p-2 rounded-xl hover:bg-white/10 transition-colors"
                      aria-label={showKey ? 'Скрыть ключ' : 'Показать ключ'}
                    >
                      {showKey ? (
                        <EyeOff className="w-4 h-4 text-white/60" />
                      ) : (
                        <Eye className="w-4 h-4 text-white/60" />
                      )}
                    </button>
                    <button
                      onClick={() => copy(user.vpnKey, 'vpnkey')}
                      className="glass p-2 rounded-xl hover:bg-white/10 transition-colors"
                      aria-label="Скопировать VPN ключ"
                    >
                      {copiedField === 'vpnkey' ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-white/60" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Account info card */}
          <div className="glass rounded-3xl p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-violet-400" />
              <h3 className="text-white font-semibold">Аккаунт</h3>
            </div>

            <InfoRow label="Логин" value={user.login} onCopy={() => copy(user.login, 'login')} copied={copiedField === 'login'} />
            <InfoRow
              label="Пароль"
              value="••••••••••••••"
              onCopy={() => copy(user.password, 'password')}
              copied={copiedField === 'password'}
            />
            <InfoRow
              label="Email"
              value={user.email}
              truncate
            />

            <div className="border-t border-white/10 pt-4 mt-auto">
              <div className="flex items-center justify-between text-xs text-white/40">
                <span>Активен с</span>
                <span>
                  {new Date(user.createdAt).toLocaleDateString('ru-RU', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Servers list */}
          <div className="lg:col-span-3 glass rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <Wifi className="w-5 h-5 text-blue-400" />
              <h3 className="text-white font-semibold">Доступные серверы</h3>
              <span className="ml-auto glass px-3 py-1 rounded-full text-xs text-white/50">
                50+ серверов
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {servers.map((server) => (
                <ServerCard key={server.city} server={server} />
              ))}
            </div>
            <p className="text-center text-white/30 text-xs mt-6">
              Полный список серверов доступен в приложении
            </p>
          </div>

          {/* Security info */}
          <div className="lg:col-span-3 glass rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <Lock className="w-5 h-5 text-emerald-400" />
              <h3 className="text-white font-semibold">Параметры безопасности</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Протокол', value: 'WireGuard' },
                { label: 'Шифрование', value: 'AES-256' },
                { label: 'DNS Leak', value: 'Защита' },
                { label: 'Kill Switch', value: user.plan !== 'basic' ? 'Активен' : 'Недоступен' },
              ].map(({ label, value }) => (
                <div key={label} className="glass rounded-2xl p-4 text-center">
                  <p className="text-white/40 text-xs mb-1">{label}</p>
                  <p className="text-white font-semibold text-sm">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-4 text-center">
      <Icon className="w-5 h-5 text-blue-400 mx-auto mb-2" />
      <div className="text-white font-bold text-lg">{value}</div>
      <div className="text-white/40 text-xs mt-0.5">{label}</div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  onCopy,
  copied,
  truncate,
}: {
  label: string;
  value: string;
  onCopy?: () => void;
  copied?: boolean;
  truncate?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 py-2 border-b border-white/5 last:border-0">
      <div className="min-w-0">
        <p className="text-white/40 text-xs mb-0.5">{label}</p>
        <p className={clsx('text-white text-sm', truncate && 'truncate max-w-[140px]')}>{value}</p>
      </div>
      {onCopy && (
        <button
          onClick={onCopy}
          className="flex-shrink-0 p-1.5 hover:bg-white/10 rounded-lg transition-colors"
          aria-label={`Скопировать ${label}`}
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-white/40" />
          )}
        </button>
      )}
    </div>
  );
}

function ServerCard({
  server,
}: {
  server: { country: string; city: string; ping: number; flag: string };
}) {
  const pingColor =
    server.ping < 30
      ? 'text-emerald-400'
      : server.ping < 80
        ? 'text-yellow-400'
        : 'text-orange-400';

  return (
    <div className="glass rounded-2xl p-4 flex items-center gap-3 card-hover cursor-pointer">
      <span className="text-2xl">{server.flag}</span>
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-medium truncate">{server.country}</p>
        <p className="text-white/40 text-xs">{server.city}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className={clsx('text-xs font-semibold', pingColor)}>{server.ping}ms</p>
      </div>
    </div>
  );
}
