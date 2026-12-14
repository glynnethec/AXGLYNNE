'use client';

import React from 'react';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import Footer from '@/app/components/Footer';
import HarnessAiVideoSection from './components/HarnessAiVideoSection';
import MethodologyHarnessLanding from './components/MethodologyHarnessLanding';
import MethodologyManifesto from './components/MethodologyManifesto';

export default function MethodologyPage() {
  return (
    <BackgroundWrapper>
      <div className="glynne-methodology" style={{ minHeight: '100vh', width: '100%', overflowX: 'hidden' }}>
        <HarnessAiVideoSection />
        <MethodologyHarnessLanding />
        <MethodologyManifesto />
        <Footer />
      </div>
    </BackgroundWrapper>
  );
}
