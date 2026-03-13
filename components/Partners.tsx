'use client';
import { useReveal } from '../hooks/useReveal';

const tiers = [
  {
    badge: 'NGO & Field Partners',
    name: 'Field Deploy',
    desc: 'For NGOs and INGOs running education programs in displacement settings. We handle the tech; you handle the community.',
    features: ['Up to 500 student licenses', 'Offline-first tablet deployment', 'Multilingual curriculum library', 'Teacher dashboard access', 'Email & WhatsApp support'],
    cta: 'Apply for Pilot',
    featured: false,
  },
  {
    badge: 'Most Chosen',
    name: 'Camp Scale',
    desc: 'Full camp-wide deployment with dedicated success manager. Proven for settings of 1,000–10,000 learners.',
    features: ['Unlimited student licenses', 'Custom curriculum authoring', 'Solar + device package available', 'Dedicated success manager', 'Monthly impact reporting', 'API integration with your MEAL systems'],
    cta: 'Get in Touch',
    featured: true,
  },
  {
    badge: 'Donors & Governments',
    name: 'Fund & Impact',
    desc: 'For bilateral donors, foundations, and governments seeking measurable education outcomes at scale.',
    features: ['Multi-country programme support', 'White-label options available', 'Third-party evaluation support', 'Policy alignment consulting', 'Executive quarterly briefings'],
    cta: 'Schedule a Briefing',
    featured: false,
  },
];

export default function Partners() {
  const ref = useReveal();

  return (
    <section id="partners" ref={ref as any} style={{ padding: '8rem 0', background: 'var(--cream)' }}>
      <div className="section-inner">
        <span className="section-tag reveal">Partnership Models</span>
        <h2 className="section-headline reveal reveal-delay-1">Choose How<br /><em>You Contribute</em></h2>

        <div className="partner-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginTop: '4rem' }}>
          {tiers.map((t, i) => <PartnerCard key={t.name} {...t} delay={i + 1} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .partner-grid { grid-template-columns: 1fr !important; max-width: 520px; }
        }
      `}</style>
    </section>
  );
}

function PartnerCard({ badge, name, desc, features, cta, featured, delay }: {
  badge: string; name: string; desc: string; features: string[]; cta: string; featured: boolean; delay: number;
}) {
  const fg = featured ? 'var(--sand)' : 'var(--earth)';
  const fgMuted = featured ? 'rgba(245,236,215,0.55)' : 'var(--muted)';
  const fgList = featured ? 'rgba(245,236,215,0.78)' : 'var(--slate)';
  const check = featured ? 'var(--gold)' : 'var(--green)';

  return (
    <div className={`reveal reveal-delay-${delay}`}
      style={{ border: `1.5px solid ${featured ? 'var(--earth)' : 'var(--warm)'}`, borderRadius: 20, padding: '2.75rem 2.5rem', background: featured ? 'var(--earth)' : 'transparent', transition: 'all 0.3s', cursor: 'default', display: 'flex', flexDirection: 'column' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = featured ? 'var(--gold)' : 'var(--ochre)'; e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = featured ? '0 20px 56px rgba(44,24,16,0.4)' : '0 20px 56px rgba(200,144,58,0.15)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = featured ? 'var(--earth)' : 'var(--warm)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>

      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: featured ? 'var(--gold)' : 'var(--ochre)', marginBottom: '1.25rem' }}>{badge}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 900, color: fg, letterSpacing: '-0.03em', marginBottom: '0.6rem' }}>{name}</div>
      <p style={{ fontSize: '0.875rem', color: fgMuted, lineHeight: 1.65, marginBottom: '2rem' }}>{desc}</p>

      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '2.5rem', flex: 1 }}>
        {features.map((f) => (
          <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.875rem', color: fgList }}>
            <span style={{ color: check, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span> {f}
          </li>
        ))}
      </ul>

      <a href="https://wa.me/2348107701730?text=Hello%20CampLearn%21%20I%27m%20interested%20in%20learning%20more%20about%20your%20pilot%20program%20and%20partnership%20opportunities." style={{ width: '100%', padding: '0.9rem', borderRadius: 12, fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', border: `1.5px solid ${featured ? 'var(--gold)' : 'var(--earth)'}`, background: featured ? 'var(--gold)' : 'transparent', color: featured ? 'var(--deep)' : 'var(--earth)', transition: 'all 0.25s', fontFamily: 'var(--font-body)', textDecoration: 'none', textAlign: 'center', display: 'block' }}
        onMouseEnter={e => { e.currentTarget.style.background = featured ? 'var(--ochre)' : 'var(--earth)'; e.currentTarget.style.color = featured ? 'var(--deep)' : 'var(--sand)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = featured ? 'var(--gold)' : 'transparent'; e.currentTarget.style.color = featured ? 'var(--deep)' : 'var(--earth)'; }}>
        {cta}
      </a>
    </div>
  );
}
