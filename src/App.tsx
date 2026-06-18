/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import ServiceIcons from './components/ServiceIcons';
import SpecialDeals from './components/SpecialDeals';
import DurationPackages from './components/DurationPackages';
import ProfessionalPacking from './components/ProfessionalPacking';
import SeasonalPackages from './components/SeasonalPackages';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServiceIcons />
        <SpecialDeals />
        <DurationPackages />
        <ProfessionalPacking />
        <SeasonalPackages />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
