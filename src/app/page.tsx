'use client';

import { useState, useEffect, useCallback } from 'react';
import Background from '@/components/Background';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import PricingSection from '@/components/PricingSection';
import AuthModal from '@/components/AuthModal';
import Dashboard from '@/components/Dashboard';
import Footer from '@/components/Footer';
import { UserCredentials, loadUser } from '@/lib/auth';

export default function Home() {
  const [user, setUser] = useState<UserCredentials | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);
  const [showDashboard, setShowDashboard] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Sync with localStorage on first mount — reading external state (localStorage)
  useEffect(() => {
    const saved = loadUser();
    const initialUser = saved ?? null;
    const initialDashboard = !!saved;
    // Use startTransition-style batch: all updates within one effect call happen synchronously
    // We must initialize from external storage exactly once
    /* eslint-disable react-hooks/set-state-in-effect */
    setUser(initialUser);
    setShowDashboard(initialDashboard);
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const openAuth = useCallback((plan?: string) => {
    setSelectedPlan(plan);
    setAuthOpen(true);
  }, []);

  const handleAuthSuccess = useCallback((credentials: UserCredentials) => {
    setUser(credentials);
    setShowDashboard(true);
    setAuthOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    setShowDashboard(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUpgrade = useCallback(() => {
    setShowDashboard(false);
    setTimeout(() => {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  const handleSelectPlan = useCallback((planId: string) => {
    if (user) {
      // Already logged in — just show dashboard
      setSelectedPlan(planId);
      setShowDashboard(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      openAuth(planId);
    }
  }, [user, openAuth]);

  if (!hydrated) {
    return (
      <div className="min-h-dvh bg-[#050510] flex items-center justify-center">
        <Background />
        <div className="relative glass rounded-2xl p-8 flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-t-blue-400 border-r-violet-400 border-b-transparent border-l-transparent animate-spin" />
          <p className="text-white/50 text-sm">Загрузка...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-dvh">
      <Background />

      <Navbar
        onAuthClick={() => openAuth()}
        isLoggedIn={!!user}
        onDashboardClick={() => {
          setShowDashboard(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="relative z-10">
        {showDashboard && user ? (
          <Dashboard
            user={user}
            onLogout={handleLogout}
            onUpgrade={handleUpgrade}
          />
        ) : (
          <>
            <HeroSection
              onGetStarted={() => openAuth()}
              onViewPlans={() => {
                document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            <FeaturesSection />
            <PricingSection
              onSelectPlan={handleSelectPlan}
              currentPlan={user?.plan}
            />
          </>
        )}
      </main>

      <Footer />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleAuthSuccess}
        selectedPlan={selectedPlan}
      />
    </div>
  );
}
