'use client';
import { useReveal } from '../hooks/useReveal';

export default function CTA() {
  const ref = useReveal();

  return (
    <section ref={ref as any} style={{ padding: '8rem 0', background: 'var(--cream)' }}>
      <div className="section-inner">
        <div className="reveal" style={{ background: 'var(--earth)', borderRadius: 32, padding: 'clamp(3rem, 6vw, 6rem)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
          <div style={{ position: 'absolute', top: -60, left: -60, width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,144,58,0.18) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -80, right: -40, width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,72,40,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem' }}>Join the Mission</div>

            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--sand)', marginBottom: '1.5rem' }}>
              Ready to Expand<br /><em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>the Horizon?</em>
            </h2>

            <p style={{ fontSize: '1.05rem', color: 'rgba(245,236,215,0.6)', maxWidth: 520, margin: '0 auto 3.5rem', lineHeight: 1.75 }}>
              Join us in our mission to bring quality education to the world's most vulnerable youth. Every partnership moves the needle.
            </p>

            <div className="cta-btns" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="https://wa.me/2348107701730?text=Hello%20CampLearn%21%20I%27m%20interested%20in%20learning%20more%20about%20your%20pilot%20program%20and%20partnership%20opportunities." style={{ background: 'var(--gold)', color: 'var(--deep)', padding: '1.1rem 2.5rem', borderRadius: 100, fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer', transition: 'all 0.25s', fontFamily: 'var(--font-body)', textDecoration: 'none', display: 'inline-block' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--ochre)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(212,168,67,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                Partner With Us
              </a>
              <a href="https://wa.me/2348107701730" style={{ background: 'transparent', color: 'var(--sand)', padding: '1.1rem 2.5rem', borderRadius: 100, fontWeight: 600, fontSize: '1rem', border: '1.5px solid rgba(255,255,255,0.25)', cursor: 'pointer', transition: 'all 0.25s', fontFamily: 'var(--font-body)', textDecoration: 'none', display: 'inline-block' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.55)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; e.currentTarget.style.background = 'transparent'; }}>
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 480px) { .cta-btns { flex-direction: column; align-items: center; } }`}</style>
    </section>
  );
}
