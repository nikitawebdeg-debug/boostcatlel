'use client';

export default function Background() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[#050510]" />

      {/* Deep radial center glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(79,142,255,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Orb 1 — blue, top-left */}
      <div
        className="animate-orb-1 absolute rounded-full"
        style={{
          width: 'clamp(300px, 40vw, 700px)',
          height: 'clamp(300px, 40vw, 700px)',
          top: '-10%',
          left: '-5%',
          background:
            'radial-gradient(circle, rgba(79,142,255,0.18) 0%, rgba(79,142,255,0.06) 50%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Orb 2 — violet, bottom-right */}
      <div
        className="animate-orb-2 absolute rounded-full"
        style={{
          width: 'clamp(350px, 45vw, 800px)',
          height: 'clamp(350px, 45vw, 800px)',
          bottom: '-15%',
          right: '-8%',
          background:
            'radial-gradient(circle, rgba(139,92,246,0.2) 0%, rgba(139,92,246,0.06) 50%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Orb 3 — cyan, center-right */}
      <div
        className="animate-orb-3 absolute rounded-full"
        style={{
          width: 'clamp(200px, 30vw, 500px)',
          height: 'clamp(200px, 30vw, 500px)',
          top: '40%',
          right: '10%',
          background:
            'radial-gradient(circle, rgba(6,182,212,0.12) 0%, rgba(6,182,212,0.04) 50%, transparent 70%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(5,5,16,0.6) 100%)',
        }}
      />
    </div>
  );
}
