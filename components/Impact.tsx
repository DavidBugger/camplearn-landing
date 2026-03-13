'use client';
import { useEffect, useRef } from 'react';
import { useReveal } from '../hooks/useReveal';

const stats = [
  { count: 47, suffix: 'K+', label: 'Students actively learning across 18 countries' },
  { count: 92, suffix: '%', label: 'Average curriculum completion vs 34% industry average' },
  { count: 3.2, suffix: 'M+', label: 'Lessons delivered since 2021 — offline and online' },
  { count: 78, suffix: '%', label: 'Students show measurable literacy gains within 6 months' },
];

const testimonials = [
  { text: "Before CampLearn, half my students missed lessons when the generator was out. Now every child has access to the full curriculum every single day, regardless of power or connectivity.", name: 'Amina Hassan', role: 'Primary Teacher, Kakuma Refugee Camp, Kenya', initial: 'A' },
  { text: "The data we get from CampLearn helps us make real decisions about curriculum. We went from guessing to knowing — and our students are better for it.", name: 'Dr. David Osei', role: 'Education Coordinator, IRC — West Africa', initial: 'D' },
];

export default function Impact() {
  const ref = useReveal();
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const counters = counterRef.current?.querySelectorAll('[data-count]');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const target = parseFloat(el.dataset.count!);
        const suffix = el.dataset.suffix || '';
        const isDecimal = !Number.isInteger(target);
        const dur = 1800;
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / dur, 1);
          const v = target * (1 - Math.pow(1 - p, 3));
          el.textContent = (isDecimal ? v.toFixed(1) : Math.floor(v)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters?.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="impact" ref={ref as any} style={{ padding: '8rem 0', background: 'var(--earth)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -100, right: -100, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,144,58,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -80, left: -60, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,72,40,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="section-inner">
        <span className="section-tag reveal" style={{ color: 'var(--gold)' }}>Measurable Change</span>
        <h2 className="section-headline reveal reveal-delay-1" style={{ color: 'var(--sand)' }}>The Numbers<br /><em>Don't Lie</em></h2>

        <div ref={counterRef} className="impact-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', margin: '4rem 0' }}>
          {stats.map((s, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1}`}
              style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: '2.5rem 2rem', position: 'relative', cursor: 'default', transition: 'border-color 0.3s, transform 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,168,67,0.5)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'none'; }}>
              <div data-count={s.count} data-suffix={s.suffix}
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: 'var(--gold)', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: '0.75rem' }}>
                0
              </div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(245,236,215,0.5)', lineHeight: 1.55 }}>{s.label}</div>
              <span style={{ position: 'absolute', bottom: '1.25rem', right: '1.25rem', color: 'rgba(212,168,67,0.25)', fontSize: '1.3rem' }}>↗</span>
            </div>
          ))}
        </div>

        <div className="impact-quotes" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {testimonials.map((t, i) => (
            <div key={i} className={`reveal${i > 0 ? ' reveal-delay-2' : ''}`}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '2.5rem', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '1rem', right: '1.5rem', fontFamily: 'var(--font-display)', fontSize: '4.5rem', color: 'rgba(212,168,67,0.12)', lineHeight: 1, userSelect: 'none' }}>"</div>
              <p style={{ fontSize: '0.975rem', lineHeight: 1.8, color: 'rgba(245,236,215,0.72)', fontStyle: 'italic', marginBottom: '1.75rem' }}>{t.text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--ochre)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, color: 'white', fontSize: '1rem', flexShrink: 0 }}>{t.initial}</div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--sand)', fontSize: '0.88rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.73rem', color: 'rgba(245,236,215,0.4)', marginTop: 2 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .impact-stats { grid-template-columns: repeat(2, 1fr) !important; }
          .impact-quotes { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .impact-stats { grid-template-columns: 1fr 1fr !important; gap: 1rem !important; }
        }
      `}</style>
    </section>
  );
}
