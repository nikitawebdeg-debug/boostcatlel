'use client';

import { useState, useEffect, useRef } from 'react';
import { X, Mail, CheckCircle2, Copy, Check, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { UserCredentials, saveUser } from '@/lib/auth';
import clsx from 'clsx';

type Step = 'email' | 'loading' | 'success';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: UserCredentials) => void;
  selectedPlan?: string;
}

export default function AuthModal({ isOpen, onClose, onSuccess, selectedPlan }: AuthModalProps) {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [credentials, setCredentials] = useState<UserCredentials | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Reset modal state whenever it opens — syncing to the isOpen external signal
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (isOpen) {
      setStep('email');
      setEmail('');
      setError('');
      setCredentials(null);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!validateEmail(email)) {
      setError('Введите корректный email');
      return;
    }
    setStep('loading');
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, plan: selectedPlan || 'basic' }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Ошибка сервера');
        setStep('email');
        return;
      }
      const user: UserCredentials = data.credentials;
      saveUser(user);
      setCredentials(user);
      setStep('success');
    } catch {
      setError('Нет соединения с сервером');
      setStep('email');
    }
  };

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // fallback
    }
  };

  const handleEnterDashboard = () => {
    if (credentials) {
      onSuccess(credentials);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
      aria-modal="true"
      role="dialog"
      aria-labelledby="auth-title"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" />

      {/* Modal */}
      <div className="relative w-full max-w-md animate-scale-in glass-strong rounded-3xl overflow-hidden">
        {/* Gradient accent top */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(79,142,255,0.8), rgba(139,92,246,0.8), transparent)',
          }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl hover:bg-white/10 transition-colors z-10"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5 text-white/60" />
        </button>

        <div className="p-8">
          {/* Email step */}
          {step === 'email' && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/30 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h2 id="auth-title" className="text-lg font-bold text-white">
                    Войти в Boost Cartel
                  </h2>
                  <p className="text-sm text-white/50">Введите email — мы всё сделаем сами</p>
                </div>
              </div>

              {selectedPlan && (
                <div className="glass px-4 py-3 rounded-xl mb-6 flex items-center gap-2 border border-violet-500/20">
                  <span className="w-2 h-2 rounded-full bg-violet-400" />
                  <span className="text-sm text-white/70">
                    Выбран тариф:{' '}
                    <span className="text-white font-medium capitalize">{selectedPlan === 'pro' ? 'Pro' : selectedPlan === 'standard' ? 'Standard' : 'Basic'}</span>
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email-input" className="block text-sm text-white/60 mb-2">
                    Email адрес
                  </label>
                  <input
                    ref={inputRef}
                    id="email-input"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    placeholder="your@email.com"
                    className={clsx(
                      'input-glass w-full px-4 py-3.5 rounded-xl text-sm',
                      error && 'border-red-500/50'
                    )}
                    autoComplete="email"
                    required
                    aria-invalid={!!error}
                    aria-describedby={error ? 'email-error' : undefined}
                  />
                  {error && (
                    <p id="email-error" className="text-red-400 text-xs mt-2" role="alert">
                      {error}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-primary relative z-10 w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Продолжить
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </form>

              <p className="text-white/30 text-xs text-center mt-4">
                Мы создадим аккаунт и пришлём данные на email
              </p>
            </div>
          )}

          {/* Loading step */}
          {step === 'loading' && (
            <div className="py-8 flex flex-col items-center gap-6 text-center">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-2 border-white/10" />
                <div className="absolute inset-0 rounded-full border-2 border-t-blue-400 border-r-violet-400 border-b-transparent border-l-transparent animate-spin" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Создаём ваш аккаунт</h3>
                <p className="text-white/50 text-sm">Генерируем данные для входа...</p>
              </div>
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Success step */}
          {step === 'success' && credentials && (
            <div>
              <div className="flex flex-col items-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 border border-emerald-500/30 flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                </div>
                <h2 className="text-lg font-bold text-white">Аккаунт создан!</h2>
                <p className="text-sm text-white/50">Сохраните данные для входа</p>
              </div>

              <div className="space-y-3 mb-6">
                {/* Login */}
                <CredentialField
                  label="Логин"
                  value={credentials.login}
                  onCopy={() => copyToClipboard(credentials.login, 'login')}
                  copied={copiedField === 'login'}
                />
                {/* Password */}
                <CredentialField
                  label="Пароль"
                  value={credentials.password}
                  hidden={!showPassword}
                  onCopy={() => copyToClipboard(credentials.password, 'password')}
                  copied={copiedField === 'password'}
                  action={
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                      aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4 text-white/50" />
                      ) : (
                        <Eye className="w-4 h-4 text-white/50" />
                      )}
                    </button>
                  }
                />
                {/* VPN Key */}
                <CredentialField
                  label="VPN Ключ"
                  value={credentials.vpnKey}
                  onCopy={() => copyToClipboard(credentials.vpnKey, 'vpnkey')}
                  copied={copiedField === 'vpnkey'}
                  mono
                />
              </div>

              <div className="glass rounded-xl px-4 py-3 mb-6 flex items-start gap-2 border border-yellow-500/20">
                <span className="text-yellow-400 text-sm mt-0.5">⚠</span>
                <p className="text-white/60 text-xs">
                  Данные отправлены на <span className="text-white">{credentials.email}</span>. Сохраните их в надёжном месте.
                </p>
              </div>

              <button
                onClick={handleEnterDashboard}
                className="btn-primary relative z-10 w-full py-3.5 rounded-xl text-sm font-semibold"
              >
                <span className="relative z-10">Войти в личный кабинет</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface CredentialFieldProps {
  label: string;
  value: string;
  hidden?: boolean;
  onCopy: () => void;
  copied: boolean;
  action?: React.ReactNode;
  mono?: boolean;
}

function CredentialField({ label, value, hidden, onCopy, copied, action, mono }: CredentialFieldProps) {
  return (
    <div className="glass rounded-xl p-3">
      <div className="text-xs text-white/40 mb-1">{label}</div>
      <div className="flex items-center justify-between gap-2">
        <span
          className={clsx(
            'text-sm text-white flex-1 truncate',
            mono && 'font-mono text-xs',
            hidden && 'tracking-widest text-white/50'
          )}
        >
          {hidden ? '•'.repeat(Math.min(value.length, 14)) : value}
        </span>
        <div className="flex items-center gap-1 flex-shrink-0">
          {action}
          <button
            onClick={onCopy}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
            aria-label={`Скопировать ${label}`}
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-white/50" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
