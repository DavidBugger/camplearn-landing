import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem', fontFamily: 'var(--font-body)' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '8rem', fontWeight: 900, color: 'var(--warm)', lineHeight: 1 }}>404</div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 900, color: 'var(--earth)', letterSpacing: '-0.03em', marginTop: '1rem', marginBottom: '1rem' }}>
        This page is <em style={{ fontStyle: 'italic', color: 'var(--ochre)' }}>off the grid.</em>
      </h1>
      <p style={{ color: 'var(--muted)', fontSize: '1rem', maxWidth: 400, lineHeight: 1.7, marginBottom: '2.5rem' }}>
        Just like our students learn without connectivity, we sometimes lose a page. Let's get you back on track.
      </p>
      <Link href="/" style={{ background: 'var(--earth)', color: 'var(--sand)', padding: '1rem 2.5rem', borderRadius: 100, fontWeight: 700, textDecoration: 'none', fontSize: '0.95rem', transition: 'all 0.2s' }}>
        Back to Home
      </Link>
    </div>
  );
}
