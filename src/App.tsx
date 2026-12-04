/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { CoverageAndScheduleSection } from './components/CoverageAndScheduleSection';
import { ContactAndFooter } from './components/ContactAndFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#2E1065]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <ServicesSection />
          <WhyChooseSection />
          <CoverageAndScheduleSection />
        </main>
        <ContactAndFooter />
      </div>
    </MotionConfig>
  );
}
