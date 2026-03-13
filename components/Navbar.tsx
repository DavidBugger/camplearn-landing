'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

const links = [
  ['#features', 'Platform'],
  ['#impact', 'Impact'],
  ['#how', 'How It Works'],
  ['#partners', 'Partner'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: scrolled ? '0.75rem 3rem' : '1.25rem 3rem',
        background: 'rgba(250,246,238,0.92)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(200,144,58,0.15)',
        boxShadow: scrolled ? '0 2px 32px rgba(44,24,16,0.08)' : 'none',
        transition: 'padding 0.35s ease, box-shadow 0.35s ease',
      }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none', zIndex: 10 }}>
          <div style={{
            width: 34, height: 34, background: 'var(--earth)', borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--gold)', fontSize: 13, fontWeight: 900,
            fontFamily: 'var(--font-display)',
          }}>▲</div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.25rem', color: 'var(--earth)', letterSpacing: '-0.02em' }}>
            Camp<span style={{ color: 'var(--ochre)' }}>Learn</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: '2.25rem', listStyle: 'none' }}>
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} style={{ textDecoration: 'none', color: 'var(--slate)', fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.02em', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--ochre)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--slate)')}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href="#partners" style={{
              textDecoration: 'none', color: 'var(--sand)', background: 'var(--earth)',
              padding: '0.55rem 1.4rem', borderRadius: 100, fontWeight: 600, fontSize: '0.875rem',
              display: 'inline-block', transition: 'background 0.2s, transform 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--ochre)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--earth)'; e.currentTarget.style.transform = 'none'; }}>
              Get Started
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button className="nav-hamburger" onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
          style={{ display: 'none', flexDirection: 'column', gap: 5, background: 'none', border: 'none', cursor: 'pointer', padding: 8, zIndex: 10 }}>
          <span style={{ display: 'block', width: 24, height: 2, background: 'var(--earth)', borderRadius: 2, transition: 'all 0.3s', transform: open ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
          <span style={{ display: 'block', width: 24, height: 2, background: 'var(--earth)', borderRadius: 2, transition: 'all 0.3s', opacity: open ? 0 : 1 }} />
          <span style={{ display: 'block', width: 24, height: 2, background: 'var(--earth)', borderRadius: 2, transition: 'all 0.3s', transform: open ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 150,
        background: 'var(--cream)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        gap: '2.5rem',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.4s cubic-bezier(0.77, 0, 0.175, 1)',
      }}>
        {links.map(([href, label]) => (
          <a key={href} href={href}
            onClick={() => setOpen(false)}
            style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 900, color: 'var(--earth)', textDecoration: 'none', letterSpacing: '-0.03em', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--ochre)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--earth)')}>
            {label}
          </a>
        ))}
        <a href="#partners" onClick={() => setOpen(false)}
          style={{ marginTop: '1rem', background: 'var(--earth)', color: 'var(--sand)', padding: '1rem 3rem', borderRadius: 100, fontWeight: 700, fontSize: '1.1rem', textDecoration: 'none' }}>
          Get Started
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
          nav { padding-left: 1.5rem !important; padding-right: 1.5rem !important; }
        }
      `}</style>
    </>
  );
}
