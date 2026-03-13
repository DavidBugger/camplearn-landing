'use client';
import Image from 'next/image';

const cards = [
  { label: '📖 Active Session', title: 'Grade 6 Mathematics', desc: 'Fractions & Decimals — Module 3 of 8', fill: '68%', color: 'var(--gold)' },
  { label: '📡 Offline Mode', title: 'No Internet? No Problem.', desc: 'Full curriculum synced to device. Works with zero connectivity.', fill: '100%', color: '#2D5A3D' },
  { label: '🏆 This Week', title: '3,241 Lessons Completed', desc: "Across Kakuma, Za'atari & Kutupalong camps", fill: '84%', color: 'var(--rust)' },
];

export default function Hero() {
  return (
    <section style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', paddingTop: 80, position: 'relative', overflow: 'hidden' }}>

      {/* ── Left content */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(3rem, 5vw, 6rem) clamp(2rem, 4vw, 4rem) clamp(3rem, 5vw, 6rem) clamp(2rem, 5vw, 6rem)' }}>

        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--ochre)', marginBottom: '2rem', animation: 'fadeUp 0.8s ease 0.2s both', opacity: 0 }}>
          <Image src="/logo-1.png" alt="" width={24} height={24} style={{ borderRadius: 4 }} />
          Education Without Limits
        </span>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.6rem, 5.5vw, 5rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--earth)', marginBottom: '1.8rem', animation: 'fadeUp 0.8s ease 0.4s both', opacity: 0 }}>
          Learning<br />Doesn't Stop<br />
          <em style={{ fontStyle: 'italic', color: 'var(--ochre)' }}>At the Border</em>
        </h1>

        <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.125rem)', lineHeight: 1.75, color: 'var(--muted)', maxWidth: 480, marginBottom: '3rem', fontWeight: 300, animation: 'fadeUp 0.8s ease 0.6s both', opacity: 0 }}>
          CampLearn brings offline-first, curriculum-aligned digital education to displaced youth in IDP camps — where internet is scarce but potential is limitless.
        </p>

        <div className="hero-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', animation: 'fadeUp 0.8s ease 0.8s both', opacity: 0 }}>
          <HoverLink href="https://wa.me/2348107701730?text=Hello%20CampLearn%21%20I%27m%20interested%20in%20learning%20more%20about%20your%20pilot%20program%20and%20partnership%20opportunities."
            base={{ background: 'var(--earth)', color: 'var(--sand)', padding: '1rem 2.2rem', borderRadius: 100, fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none', display: 'inline-block', transition: 'all 0.25s ease' }}
            hoverStyle={{ background: 'var(--ochre)', transform: 'translateY(-2px)', boxShadow: '0 8px 24px rgba(200,144,58,0.35)' }}>
            Start a Pilot Program
          </HoverLink>
          <HoverLink href="#how"
            base={{ color: 'var(--earth)', padding: '1rem 2rem', borderRadius: 100, fontWeight: 500, fontSize: '0.95rem', border: '1.5px solid var(--earth)', background: 'transparent', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.25s ease' }}
            hoverStyle={{ background: 'var(--warm)', transform: 'translateY(-2px)' }}>
            <span>See How It Works</span><span>→</span>
          </HoverLink>
        </div>

        <div style={{ display: 'flex', gap: '2.5rem', marginTop: '4rem', paddingTop: '3rem', borderTop: '1px solid var(--warm)', animation: 'fadeUp 0.8s ease 1s both', opacity: 0, flexWrap: 'wrap' }}>
          {[['Targeting 5K+', 'Pilot Learners'], ['Curriculum Ready', 'for Deployment'], ['3 Initial Locations', 'Phase 1']].map(([num, label]) => (
            <div key={label}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 900, color: 'var(--earth)' }}>{num}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.2rem' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right visual panel */}
      <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--earth)', minHeight: 480 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 30%, rgba(200,144,58,0.22) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(168,72,40,0.18) 0%, transparent 50%)' }} />

        {/* Live badge */}
        <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', zIndex: 10, background: 'var(--accent)', color: 'white', fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.4rem 0.9rem', borderRadius: 100, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'white', display: 'inline-block', animation: 'pulse 1.5s infinite' }} />
          Preparing for Pilot Deployment
        </div>

        {/* Cards */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1.25rem', padding: '4rem 2.5rem 2rem' }}>
          {cards.map((card, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 18, padding: '1.75rem', width: '100%', maxWidth: 370,
              backdropFilter: 'blur(8px)',
              transform: i === 1 ? 'translateX(20px)' : i === 2 ? 'translateX(-14px)' : undefined,
              animation: `float${i} 6s ease-in-out ${i * -2}s infinite`,
              transition: 'transform 0.3s',
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.6rem' }}>{card.label}</div>
              <div style={{ color: 'var(--sand)', fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.4rem' }}>{card.title}</div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(245,236,215,0.58)', lineHeight: 1.5 }}>{card.desc}</div>
              <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 100, overflow: 'hidden', marginTop: '1rem' }}>
                <div style={{ height: '100%', width: card.fill, background: card.color, borderRadius: 100 }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        @keyframes float0 { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes float1 { 0%,100% { transform: translateX(20px) translateY(0); } 50% { transform: translateX(20px) translateY(-8px); } }
        @keyframes float2 { 0%,100% { transform: translateX(-14px) translateY(0); } 50% { transform: translateX(-14px) translateY(-8px); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }

        @media (max-width: 900px) {
          section { grid-template-columns: 1fr !important; }
          section > div:last-child { min-height: 420px !important; }
        }
        @media (max-width: 480px) {
          .hero-actions { flex-direction: column; align-items: flex-start; }
          .hero-actions a { width: 100%; justify-content: center; text-align: center; }
        }
      `}</style>
    </section>
  );
}

function HoverLink({ href, base, hoverStyle, children }: { href: string; base: React.CSSProperties; hoverStyle: React.CSSProperties; children: React.ReactNode }) {
  return (
    <a href={href} style={base}
      onMouseEnter={e => Object.assign(e.currentTarget.style, hoverStyle)}
      onMouseLeave={e => Object.assign(e.currentTarget.style, base)}>
      {children}
    </a>
  );
}
