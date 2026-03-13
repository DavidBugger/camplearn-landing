'use client';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import Features from '../components/Features';
import Impact from '../components/Impact';
import HowItWorks from '../components/HowItWorks';
import Partners from '../components/Partners';
import CTA from '../components/CTA';
import NewsletterBar from '../components/NewsletterBar';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustBar />
      <Features />
      <Impact />
      <HowItWorks />
      <Partners />
      <CTA />
      <NewsletterBar />
      <Footer />
    </main>
  );
}
