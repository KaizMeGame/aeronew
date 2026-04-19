import Hero from '../components/Hero';
import ServerStatus from '../components/ServerStatus';
import News from '../components/News';
import Features from '../components/Features';
import CTA from '../components/CTA';
import AdminPanel from '../components/AdminPanel';
import { useState } from 'react';

export default function Home({ showAdmin }: { showAdmin: boolean }) {
  return (
    <>
      <Hero />
      <ServerStatus />
      <News />
      <Features />
      <CTA />
      {showAdmin && <AdminPanel />}
    </>
  );
}
