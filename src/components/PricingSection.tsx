'use client';

import { Check, Star, Zap } from 'lucide-react';
import { PLANS } from '@/lib/auth';
import clsx from 'clsx';

interface PricingSectionProps {
  onSelectPlan: (planId: string) => void;
  currentPlan?: string;
}

export default function PricingSection({ onSelectPlan, currentPlan }: PricingSectionProps) {
  const plans = Object.values(PLANS);

  return (
    <section
      id="pricing"
      className="relative py-20 sm:py-28 lg:py-36 px-4 sm:px-6 lg:px-8"
      aria-labelledby="pricing-title"
    >
      {/* Section glow */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent)',
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 text-sm text-white/70">
            <Star className="w-4 h-4 text-yellow-400" />
            Простые и прозрачные цены
          </div>
          <h2
            id="pricing-title"
            className="font-bold text-white mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Выберите{' '}
            <span className="gradient-text">ваш тариф</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto" style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)' }}>
            Все тарифы включают полный доступ к серверам и надёжное шифрование
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center">
          {plans.map((plan, idx) => {
            const isPro = 'popular' in plan && plan.popular;
            const isCurrent = currentPlan === plan.id;

            return (
              <div
                key={plan.id}
                className={clsx(
                  'relative rounded-3xl p-6 lg:p-8 card-hover',
                  isPro
                    ? 'md:-mt-4 md:mb-4'
                    : '',
                  'animate-fade-in-up opacity-0',
                  idx === 0 && 'delay-100',
                  idx === 1 && 'delay-200',
                  idx === 2 && 'delay-300',
                )}
                style={{ animationFillMode: 'forwards' }}
              >
                {/* Popular glow for pro */}
                {isPro && (
                  <div
                    className="absolute inset-0 rounded-3xl"
                    style={{
                      background: 'linear-gradient(135deg, rgba(79,142,255,0.15) 0%, rgba(139,92,246,0.15) 100%)',
                      filter: 'blur(1px)',
                    }}
                  />
                )}

                {/* Card background */}
                <div
                  className={clsx(
                    'absolute inset-0 rounded-3xl',
                    isPro ? 'glass-strong gradient-border' : 'glass'
                  )}
                />

                {/* Glow for pro */}
                {isPro && (
                  <div className="absolute inset-0 rounded-3xl glow-violet opacity-50" />
                )}

                <div className="relative z-10">
                  {/* Popular badge */}
                  {isPro && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-gradient-to-r from-blue-500 to-violet-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                      <Zap className="w-3 h-3" />
                      Best Value
                    </div>
                  )}

                  {/* Plan name */}
                  <div className="mb-6">
                    <h3
                      className={clsx(
                        'font-bold text-xl mb-1',
                        isPro ? 'gradient-text' : 'text-white'
                      )}
                    >
                      {plan.name}
                    </h3>
                    <p className="text-white/50 text-sm">{plan.description}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-8">
                    <div className="flex items-end gap-1">
                      <span
                        className={clsx(
                          'font-bold',
                          isPro ? 'gradient-text' : 'text-white'
                        )}
                        style={{ fontSize: 'clamp(2.5rem, 4vw, 3rem)' }}
                      >
                        {plan.price}₽
                      </span>
                      <span className="text-white/40 mb-2 text-sm">/{plan.period}</span>
                    </div>
                    <div className="text-white/50 text-sm mt-1">
                      {plan.devices === 1 ? '1 устройство' : `${plan.devices} устройства`}
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-white/80">
                        <span
                          className={clsx(
                            'flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center',
                            isPro
                              ? 'bg-gradient-to-br from-blue-500/30 to-violet-500/30 text-blue-400'
                              : 'bg-white/10 text-white/60'
                          )}
                        >
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    onClick={() => onSelectPlan(plan.id)}
                    disabled={isCurrent}
                    className={clsx(
                      'w-full py-3.5 rounded-2xl text-sm font-semibold transition-all duration-300',
                      isCurrent
                        ? 'bg-white/10 text-white/40 cursor-default'
                        : isPro
                          ? 'btn-primary relative z-10 text-white'
                          : 'btn-secondary'
                    )}
                    aria-label={isCurrent ? `Текущий тариф ${plan.name}` : `Выбрать тариф ${plan.name}`}
                  >
                    <span className={isPro && !isCurrent ? 'relative z-10' : ''}>
                      {isCurrent ? 'Текущий тариф' : isPro ? 'Выбрать Pro' : 'Выбрать'}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <p className="text-center text-white/30 text-sm mt-10">
          Все тарифы активируются мгновенно · Нет скрытых платежей · Отмена в любое время
        </p>
      </div>
    </section>
  );
}
