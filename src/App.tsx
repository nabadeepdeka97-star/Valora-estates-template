import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EstateCollection from './components/EstateCollection';
import EstateModal from './components/EstateModal';
import FloorPlanSwitcher from './components/FloorPlanSwitcher';
import EmiCalculator from './components/EmiCalculator';
import VipPassGenerator from './components/VipPassGenerator';
import TestimonialsAndFooter from './components/TestimonialsAndFooter';
import { ESTATES, type Estate } from './data/estates';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('valora-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeEstate, setActiveEstate] = useState<Estate | null>(null);
  const [preselectedVilla, setPreselectedVilla] = useState<string>(ESTATES[0].name);

  // EMI Calculator shared state so villas & floor plans can prefill it directly
  const [priceCr, setPriceCr] = useState<number>(11.5);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(25);
  const [interestRate, setInterestRate] = useState<number>(8.65);
  const [tenureYears, setTenureYears] = useState<number>(20);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('valora-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
  }, [isDark]);

  const handleOpenEmiWithPrice = (targetPriceCr: number) => {
    const clamped = Math.min(25, Math.max(4, Math.round(targetPriceCr * 2) / 2));
    setPriceCr(clamped);
    setActiveEstate(null);
    setTimeout(() => scrollToSection('emi-calculator'), 80);
  };

  const handleRequestVipPass = (estateName: string) => {
    setPreselectedVilla(estateName);
    setActiveEstate(null);
    setTimeout(() => scrollToSection('vip-pass'), 80);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] dark:bg-[#0D0E11] dark:text-[#F5F3EE] transition-colors duration-200">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onBookTour={() => scrollToSection('vip-pass')}
      />

      <main>
        <Hero />

        <EstateCollection onSelectEstate={(estate) => setActiveEstate(estate)} />

        <FloorPlanSwitcher onEstimateEmi={handleOpenEmiWithPrice} />

        <EmiCalculator
          priceCr={priceCr}
          setPriceCr={setPriceCr}
          downPaymentPct={downPaymentPct}
          setDownPaymentPct={setDownPaymentPct}
          interestRate={interestRate}
          setInterestRate={setInterestRate}
          tenureYears={tenureYears}
          setTenureYears={setTenureYears}
        />

        <VipPassGenerator preselectedVilla={preselectedVilla} />

        <TestimonialsAndFooter />
      </main>

      <EstateModal
        estate={activeEstate}
        onClose={() => setActiveEstate(null)}
        onOpenEmi={handleOpenEmiWithPrice}
        onRequestVipPass={handleRequestVipPass}
      />
    </div>
  );
}
