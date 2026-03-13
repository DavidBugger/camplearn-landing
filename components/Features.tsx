'use client';
import { useReveal } from '../hooks/useReveal';

const features = [
  { icon: '📵', num: '01', title: 'Offline-First Architecture', desc: 'Full curriculum syncs when connectivity is available. Students learn uninterrupted — even in the most remote locations with zero internet access.', tag: 'Core Feature' },
  { icon: '🌍', num: '02', title: 'Multilingual Content', desc: 'Arabic, Somali, Tigrinya, French, Hausa, and 14 more languages. Localised curriculum aligned with national and UNHCR education frameworks.', tag: '19 Languages' },
  { icon: '⚡', num: '03', title: 'Solar & Low-Power Ready', desc: 'Runs on Android tablets using just 2W of power. Compatible with solar charging kits already deployed in IDP settings.', tag: 'Energy Efficient' },
  { icon: '📊', num: '04', title: 'Teacher Dashboard', desc: 'Real-time progress tracking, attendance, and comprehension analytics — synced the moment a connection is available.', tag: 'Data-Driven' },
  { icon: '🎓', num: '05', title: 'Trauma-Informed UX', desc: 'Content and interactions designed with psychosocial advisors. Calm interfaces, encouraging language, and resilience-building exercises.', tag: 'Wellbeing First' },
  { icon: '🔒', num: '06', title: 'Child-Safe by Design', desc: 'GDPR and COPPA compliant. No personal data leaves the device without explicit consent. Safe for the most vulnerable populations.', tag: 'Privacy Protected' },
];

export default function Features() {
  const ref = useReveal();

  return (
    <section id="features" ref={ref as any} style={{ padding: '8rem 0', background: 'var(--cream)' }}>
      <div className="section-inner">
        <div className="features-header" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'end', marginBottom: '5rem' }}>
          <div>
            <span className="section-tag reveal">Platform Capabilities</span>
            <h2 className="section-headline reveal reveal-delay-1">Built for<br /><em>Extreme Conditions</em></h2>
          </div>
          <p className="reveal reveal-delay-2" style={{ fontSize: '1.1rem', lineHeight: 1.75, color: 'var(--muted)', fontWeight: 300 }}>
            Most edtech assumes connectivity. We assume none. Every feature of CampLearn is engineered from the ground up for low-resource environments, fragile infrastructure, and multilingual learners.
          </p>
        </div>

        <div className="features-grid reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5px', background: 'var(--warm)', border: '1.5px solid var(--warm)', borderRadius: 20, overflow: 'hidden' }}>
          {features.map((f) => <FeatureCard key={f.num} {...f} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .features-header { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .features-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 540px) {
          .features-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function FeatureCard({ icon, num, title, desc, tag }: { icon: string; num: string; title: string; desc: string; tag: string }) {
  return (
    <div style={{ background: 'var(--cream)', padding: '2.75rem 2.5rem', position: 'relative', overflow: 'hidden', transition: 'background 0.3s', cursor: 'default' }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'var(--sand)';
        (e.currentTarget.querySelector('.f-bar') as HTMLElement).style.transform = 'scaleX(1)';
        (e.currentTarget.querySelector('.f-icon') as HTMLElement).style.background = 'var(--ochre)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'var(--cream)';
        (e.currentTarget.querySelector('.f-bar') as HTMLElement).style.transform = 'scaleX(0)';
        (e.currentTarget.querySelector('.f-icon') as HTMLElement).style.background = 'var(--earth)';
      }}>
      <div className="f-bar" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, background: 'var(--ochre)', transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.4s ease' }} />
      <div className="f-icon" style={{ width: 50, height: 50, background: 'var(--earth)', borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', marginBottom: '1.75rem', transition: 'background 0.3s' }}>{icon}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--ochre)', letterSpacing: '0.1em', marginBottom: '0.65rem' }}>{num}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--earth)', marginBottom: '0.7rem', letterSpacing: '-0.02em' }}>{title}</div>
      <p style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.65 }}>{desc}</p>
      <span style={{ display: 'inline-block', marginTop: '1.4rem', fontSize: '0.68rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--green)', background: 'rgba(45,90,61,0.1)', padding: '0.28rem 0.75rem', borderRadius: 100 }}>{tag}</span>
    </div>
  );
}
