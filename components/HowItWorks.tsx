'use client';
import { useReveal } from '../hooks/useReveal';

const steps = [
  { n: '1', title: 'Assess & Configure', desc: 'Our team audits your existing infrastructure — devices, power, and community language needs — and configures the platform to match.' },
  { n: '2', title: 'Load Curriculum', desc: 'Aligned content is loaded onto ruggedised tablets including national curriculum, UNHCR literacy standards, and custom supplementary materials.' },
  { n: '3', title: 'Train Educators', desc: 'Two-day in-person or remote training for teachers and coordinators, with ongoing WhatsApp support from our field specialists.' },
  { n: '4', title: 'Launch & Monitor', desc: 'Go live. Your dashboard shows real-time engagement and progress. We review monthly data with your team and iterate together.' },
];

export default function HowItWorks() {
  const ref = useReveal();

  return (
    <section id="how" ref={ref as any} style={{ padding: '8rem 0', background: 'var(--sand)' }}>
      <div className="section-inner">
        <span className="section-tag reveal">Simple Deployment</span>
        <h2 className="section-headline reveal reveal-delay-1">
          From Zero to<br /><em>Fully Operational</em><br />in 72 Hours
        </h2>

        <div className="how-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', marginTop: '5rem', position: 'relative' }}>
          <div className="how-line" style={{ position: 'absolute', top: 28, left: '12.5%', right: '12.5%', height: 2, background: 'linear-gradient(90deg, var(--ochre), var(--rust))', zIndex: 0 }} />
          {steps.map((s, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1}`} style={{ padding: '0 2rem', position: 'relative', zIndex: 1 }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--earth)', color: 'var(--sand)', fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', transition: 'background 0.3s, transform 0.3s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--ochre)'; e.currentTarget.style.transform = 'scale(1.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--earth)'; e.currentTarget.style.transform = 'none'; }}>
                {s.n}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--earth)', marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>{s.title}</div>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.65 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .how-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 3rem !important; }
          .how-line { display: none !important; }
        }
        @media (max-width: 540px) {
          .how-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
