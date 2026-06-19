/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, MATERIALS, GALLERY, TESTIMONIALS, FAQS } from './data';
import Estimator from './components/Estimator';
import ContactForm from './components/ContactForm';
import { ImageComparisonSlider } from './components/ImageComparisonSlider';

// Lucide Icons
import {
  Flame,
  Shield,
  Hammer,
  Truck,
  Building2,
  Wrench,
  ShieldCheck,
  Check,
  Star,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  ChevronDown,
  Award,
  Maximize2,
  X,
  Sliders,
  Sparkles,
  PhoneCall,
  ExternalLink
} from 'lucide-react';

// Help resolve icon strings dynamically
const IconMap: { [key: string]: React.ComponentType<any> } = {
  Shield,
  Hammer,
  Truck,
  Building2,
  Wrench
};

export default function App() {
  // Service category tab ('residential' | 'commercial')
  const [activeTab, setActiveTab] = useState<'residential' | 'commercial'>('residential');

  // Selected Service for visual side-drawer/detail modal
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  // Gallery filter ('all' | 'residential' | 'commercial')
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'residential' | 'commercial'>('all');

  // Expanded FAQ Index
  const [faqExpandedIdx, setFaqExpandedIdx] = useState<number | null>(null);

  // Sync state between estimator and form
  const [syncedEstimate, setSyncedEstimate] = useState<{
    projectName: string;
    materialName: string;
    quantity: number;
    unitLabel: string;
    urgency: string;
    totalEstimate: number;
  } | null>(null);

  // Active service details
  const activeService = SERVICES.find(s => s.id === selectedServiceId) || null;

  // Filtered gallery items
  const filteredGallery = GALLERY.filter(
    item => galleryFilter === 'all' || item.category === galleryFilter
  );

  const handleEstimatePrefill = (details: any) => {
    setSyncedEstimate(details);
    // Smooth scroll to contact form with brief delay
    const contactElem = document.getElementById('contact-booking');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] selection:bg-amber-500 selection:text-black">
      {/* 1. Header & Navigation */}
      <header className="sticky top-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo Brand Brandings */}
            <a href="#" className="flex items-center gap-3.5 group">
              <div className="w-10 h-10 bg-amber-500 rounded-sm flex items-center justify-center shadow-xl shadow-amber-500/10 transition-transform">
                <div className="w-5 h-5 border-2 border-[#0A0A0A] rotate-45"></div>
              </div>
              <div>
                <div id="company-title" className="font-serif font-bold text-xl leading-tight tracking-tight text-white uppercase italic flex items-center gap-2">
                  APEX WELDING
                  <span className="text-[9px] font-mono tracking-widest text-[#0A0A0A] bg-amber-500 px-1.5 py-0.5 rounded-none font-bold not-italic">
                    AWS D1.1
                  </span>
                </div>
                <p className="text-[10px] text-white/40 font-mono tracking-widest">
                  PRECISION ENGINEERING & FABRICATION
                </p>
              </div>
            </a>

            {/* Desktop Navigation Link */}
            <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase text-white/60">
              <a href="#services-packages" className="hover:text-amber-500 transition-colors">Services</a>
              <a href="#alloy-specs" className="hover:text-amber-500 transition-colors">Alloys</a>
              <a href="#cost-estimator" className="hover:text-amber-500 transition-colors flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                <span>Price Calc</span>
              </a>
              <a href="#weld-gallery" className="hover:text-amber-500 transition-colors font-semibold uppercase">Projects</a>
              <a href="#faq" className="hover:text-amber-500 transition-colors">FAQ</a>
            </nav>

            {/* Emergency Hotline Button */}
            <div className="flex items-center gap-3">
              <a
                href="#contact-booking"
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 border border-white/10 hover:border-amber-500/40 bg-white/5 font-mono text-[10px] tracking-wider uppercase text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                <span>Mobile Dispatch</span>
              </a>
              <a
                href="#contact-booking"
                className="font-display font-bold text-xs tracking-widest uppercase bg-amber-500 hover:bg-amber-400 text-[#0A0A0A] px-5 py-3 rounded-none active:scale-97 transition-all flex items-center gap-1"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span className="hidden xs:inline">Book Service</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center py-20 overflow-hidden border-b border-white/10">
        {/* Background photo with industrial overlay */}
        <div className="absolute inset-0 bg-[#0A0A0A]">
          <img
            src="/src/assets/images/welding_hero_industrial_1781866270930.jpg"
            alt="Welding Fire Background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 scale-100"
          />
          <div className="absolute inset-0 bg-[#0A0A0A]/85 via-[#0A0A0A]/75 to-[#0A0A0A]/85"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/30"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero text copy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-[1px] w-12 bg-amber-500"></span>
              <span className="text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">Precision Engineering</span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.0] tracking-tight text-white font-normal">
              Forging <br/>
              <span className="italic text-amber-500 font-serif">Excellence</span>
            </h1>

            <p className="text-white/60 text-base leading-relaxed max-w-xl font-light">
              Premium custom residential and commercial fabrication. From structural repairs to bespoke architectural elements, we transform raw steel into lasting solutions. Minimizing downtime with code-compliant welds that endure.
            </p>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10 max-w-lg font-mono text-white/50">
              <div>
                <p className="text-xl font-bold text-white tracking-widest">AWS D1.1</p>
                <p className="text-[9px] text-white/40 uppercase tracking-widest">Certified Welder</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white tracking-widest">100%</p>
                <p className="text-[9px] text-white/40 uppercase tracking-widest">Penetration Guarantee</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xl font-bold text-white tracking-widest">24/7</p>
                <p className="text-[9px] text-white/40 uppercase tracking-widest">Priority Dispatch Truck</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                href="#cost-estimator"
                className="bg-amber-500 hover:bg-amber-400 text-[#0A0A0A] font-display text-xs font-bold tracking-widest uppercase py-4.5 px-8 rounded-none cursor-pointer hover:shadow-lg hover:shadow-amber-500/20 text-center transition-all flex items-center justify-center gap-2 group"
              >
                <span>Launch Price Calc</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services-packages"
                className="bg-transparent hover:bg-white/5 text-white font-mono text-xs tracking-widest uppercase border border-white/25 py-4.5 px-8 rounded-none text-center transition-colors"
              >
                Browse Services
              </a>
            </div>
          </div>

          {/* Featured master welder process showcase in hero section */}
          <div className="lg:col-span-5 block mt-10 lg:mt-0">
            <div className="relative border border-white/10 p-2.5 bg-[#0F0F0F] rounded-none shadow-2xl group overflow-hidden">
              {/* Image Frame */}
              <div className="relative aspect-[4/3] sm:aspect-[1/1] overflow-hidden border border-white/5 bg-black">
                <img
                  src="/src/assets/images/welding_hero_industrial_1781866270930.jpg"
                  alt="Apex Master Welder"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-105 contrast-105 transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Real-time Technical Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
                
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-amber-500"></div>
                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-amber-500"></div>
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-amber-500"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-amber-500"></div>

                {/* Status Indicator */}
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-[#0A0A0A]/90 border border-white/10 px-2.5 py-1 text-[8px] font-mono tracking-widest text-amber-500 font-bold uppercase rounded-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                  <span>ACTIVE RUN</span>
                </div>
              </div>

              {/* Caption Overlay */}
              <div className="p-4 bg-[#0A0A0A] border-t border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] text-amber-500 tracking-widest uppercase font-bold">AWS SPEC: SMAW/GMAW</span>
                  <span className="font-mono text-[8px] text-white/40 tracking-wider">CODE: D1.1</span>
                </div>
                <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider mb-2">
                  Heavy Iron Gate Alignment & Structural Welding
                </h4>
                <p className="text-white/60 text-[11px] leading-relaxed font-light">
                  Direct capture of manual arc manipulation, securing a custom residential safety gate alignment with heavy penetrative roots and dual-run reinforcements.
                </p>
                
                {/* Mini checklist under photo */}
                <div className="mt-4 pt-3 border-t border-white/5 grid grid-cols-2 gap-2 text-[9px] font-mono text-white/40 tracking-wider">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-amber-500 rounded-none"></span>
                    <span>FLUX-CORE IN PROGRESS</span>
                  </div>
                  <div className="text-right">
                    <span>98.6% ULTRASONIC PASS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section id="services-packages" className="py-24 bg-[#0F0F0F] border-[#1A1A1A] border-y relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="font-mono text-[10px] text-amber-500 uppercase tracking-widest bg-amber-500/10 rounded-none px-3 py-1 inline-block border border-amber-500/20">
              SOLUTIONS OVERVIEW
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight">
              Custom Residential & <span className="italic text-amber-500 font-serif">Commercial Services</span>
            </h2>
            <p className="text-white/60 text-sm leading-relaxed font-light">
              From delicate custom alloy detailing in homes to structural steel reinforcements on high-stress commercial machinery, we execute repairs that are chemically and structurally resilient.
            </p>

            {/* Service Category Toggle Tab */}
            <div className="inline-flex p-1 bg-[#0A0A0A] border border-white/10 rounded-none mt-6">
              <button
                onClick={() => setActiveTab('residential')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-none font-mono text-[10px] font-bold tracking-widest uppercase transition-all cursor-pointer ${
                  activeTab === 'residential'
                    ? 'bg-amber-500 text-[#0A0A0A] shadow'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                <HomeIcon className="w-3.5 h-3.5" />
                <span>Residential Repairs</span>
              </button>
              <button
                onClick={() => setActiveTab('commercial')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-none font-mono text-[10px] font-bold tracking-widest uppercase transition-all cursor-pointer ${
                  activeTab === 'commercial'
                    ? 'bg-white/10 text-white shadow'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Commercial / Heavy Duty</span>
              </button>
            </div>
          </div>

          {/* Services Grid matching tab */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {SERVICES.filter(service => service.category === activeTab).map((service) => {
              const IconComp = IconMap[service.icon] || Wrench;
              return (
                <div
                  key={service.id}
                  className="bg-[#0A0A0A] border border-white/10 hover:border-amber-500/30 p-8 rounded-none transition-all flex flex-col justify-between"
                >
                  <div className="space-y-5">
                    <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                      <IconComp className="w-5.5 h-5.5" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-lg text-white uppercase tracking-wider">
                        {service.title}
                      </h3>
                      <p className="text-white/60 text-xs mt-2 leading-relaxed font-light">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-4 mt-4">
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block mb-2">
                        Common Repair Scenarios:
                      </span>
                      <ul className="space-y-2">
                        {service.repairExamples.map((ex, i) => (
                          <li key={i} className="text-xs text-white/80 flex items-start gap-1.5 font-light">
                            <span className="text-amber-500 shrink-0 mt-1">•</span>
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedServiceId(service.id)}
                      className="text-[10px] font-mono tracking-widest uppercase text-white/60 hover:text-amber-500 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Specifications</span>
                      <ChevronDown className="w-3 h-3 text-amber-500" />
                    </button>
                    <a
                      href="#contact-booking"
                      className="text-[10px] font-mono font-bold tracking-widest uppercase text-amber-500 hover:text-amber-400"
                    >
                      Book Free Estimate
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Custom Repair Slogan */}
          <div className="mt-16 bg-[#0A0A0A] border border-white/10 rounded-none p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <ShieldCheck className="w-8 h-8 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-serif font-bold text-lg text-white uppercase tracking-wider">Have a unique or broken custom part?</h4>
                <p className="text-white/60 text-xs max-w-xl leading-relaxed mt-1 font-light">
                  We don't just build, we repair. Antique wrought iron furniture, heavy excavator tracks, marine railings, cast aluminum housings—we possess the advanced welding metallurgy training to work clean on any metal alloy.
                </p>
              </div>
            </div>
            <a
              href="#contact-booking"
              className="bg-white hover:bg-slate-200 text-[#0A0A0A] font-mono text-[10px] font-bold tracking-widest uppercase py-4 px-6 rounded-none cursor-pointer shadow transition-all shrink-0"
            >
              Consult a Fabricator
            </a>
          </div>
        </div>
      </section>

      {/* 4. Service Detail Drawer / Modal Overlay */}
      <AnimatePresence>
        {activeService && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedServiceId(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg bg-[#0F0F0F] border border-white/10 rounded-none p-6 lg:p-8 shadow-2xl space-y-6 overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedServiceId(null)}
                className="absolute top-4 right-4 p-1.5 rounded-none bg-[#0A0A0A] text-white/50 hover:text-white border border-white/10 cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                  {React.createElement(IconMap[activeService.icon] || Wrench, { className: 'w-5 h-5' })}
                </div>
                <div>
                  <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest bg-amber-500/10 border border-amber-500/25 px-2.5 py-0.5 rounded-none">
                    {activeService.category.toUpperCase()} SPECIFICATIONS
                  </span>
                  <h3 className="font-serif font-bold text-xl text-white uppercase tracking-wider mt-1">
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-4 text-xs text-white/70 leading-relaxed font-light">
                <div>
                  <h4 className="font-serif font-bold text-[10px] tracking-widest uppercase text-amber-500 mb-1">
                    METALLURGIC DESIGN
                  </h4>
                  <p>{activeService.fullDescription}</p>
                </div>

                <div>
                  <h4 className="font-serif font-bold text-[10px] tracking-widest uppercase text-amber-500 mb-2">
                    REPAIR DIRECTIVE SCENARIOS
                  </h4>
                  <ul className="grid grid-cols-1 gap-2 font-light">
                    {activeService.repairExamples.map((ex, idx) => (
                      <li key={idx} className="bg-[#0A0A0A] p-3 rounded-none border border-white/5 flex items-start gap-2 text-white/80">
                        <Check className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-serif font-bold text-[10px] tracking-widest uppercase text-amber-500 mb-2">
                    COMPLIANCE HIGHLIGHTS
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeService.highlights.map((hl, idx) => (
                      <span key={idx} className="bg-[#0A0A0A] text-[9px] font-mono text-white/80 px-2.5 py-1.5 rounded-none border border-white/5 tracking-wider">
                        ✦ {hl}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <a
                  href="#contact-booking"
                  onClick={() => setSelectedServiceId(null)}
                  className="flex-1 text-center bg-amber-500 hover:bg-amber-400 text-[#0A0A0A] font-mono text-[10px] font-bold tracking-widest uppercase py-3.5 px-4 rounded-none shadow transition-all"
                >
                  Request Active Quote
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedServiceId(null)}
                  className="px-4 py-3 bg-transparent hover:bg-white/5 font-mono text-[10px] tracking-widest uppercase text-white/50 hover:text-white rounded-none border border-white/10 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. Custom Alloys Specifications Selector Section */}
      <section id="alloy-specs" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-b border-white/10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="font-mono text-[10px] text-amber-500 uppercase tracking-widest bg-amber-500/10 rounded-none px-3 py-1 inline-block border border-amber-500/20">
              METALLURGICAL INTELLIGENCE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight">
              Specialized Welding on <span className="italic text-amber-500 font-serif">Diverse Alloys</span>
            </h2>
            <p className="text-white/60 text-sm leading-relaxed font-light">
              Different metals carry distinct thermal expansion limits, oxide layers, and chemical makeups. We match the shielding gas mixtures, filler metals, and pre-heat parameters perfectly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MATERIALS.map((material) => (
              <div
                key={material.id}
                className="bg-[#0F0F0F] hover:bg-[#121212] p-6 rounded-none border border-white/15 hover:border-amber-500/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 font-mono text-[10px]">
                    <span className="text-white/30 uppercase tracking-widest">Alloy Profile</span>
                    <span className="text-amber-500 font-bold bg-amber-500/10 border border-amber-500/25 px-2 py-0.5 rounded-none">
                      Coeff: {material.difficultyMultiplier}x
                    </span>
                  </div>
                  <h4 className="font-serif font-bold uppercase tracking-wider text-white text-base mb-2">
                    {material.name}
                  </h4>
                  <p className="text-white/60 text-xs leading-relaxed font-light mb-4">
                    {material.description}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4 text-[10px] font-mono text-white/40 space-y-1.5 font-sans">
                  <div className="flex justify-between">
                    <span>Thickness Scale:</span>
                    <span className="text-white/80">{material.thicknessRange}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sanitary Gas Purge:</span>
                    <span className="text-white/80">
                      {material.id === 'stainless-steel' ? 'Pure Argon purging' : material.id === 'aluminum' ? '100% Argon / Helium mix' : 'CO2 / Argon shielding'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Pricing Calculator Widget */}
      <section className="py-24 bg-[#0F0F0F] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto mb-16 text-center space-y-4">
            <span className="font-mono text-[10px] text-amber-500 uppercase tracking-widest bg-amber-500/10 rounded-none px-3 py-1 inline-block border border-amber-500/20">
              TRANSPARENT VALUE SHEET
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight">
              Cost & Design <span className="italic text-amber-500">Estimator Tool</span>
            </h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-xl mx-auto font-light">
              No hidden shop fees or dispatch surcharges. Select your project variables below, review the calculated materials, and instantly apply it to our active booking queue.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <Estimator onQuoteSubmit={handleEstimatePrefill} />
          </div>
        </div>
      </section>

      {/* 7. Gallery Section */}
      <section id="weld-gallery" className="py-24 bg-[#0A0A0A] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16">
            <div>
              <span className="font-mono text-[10px] text-amber-500 uppercase tracking-widest bg-amber-500/10 rounded-none px-3 py-1 inline-block border border-amber-500/20 mb-3">
                PROJECT METALLURGY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight">
                Our Showcase & <span className="italic text-amber-500 font-serif">Completed Works</span>
              </h2>
              <p className="text-white/60 text-sm mt-2 max-w-xl font-light">
                Every weld bead we lay is structural, straight, and aesthetic. Filter through some of our custom residential and commercial repair projects.
              </p>
            </div>

            {/* Gallery Filters */}
            <div className="flex gap-1.5 mt-6 md:mt-0 bg-[#111111] p-1 rounded-none border border-white/10 font-mono text-[10px] tracking-wider uppercase font-bold text-white">
              {(['all', 'residential', 'commercial'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setGalleryFilter(filter)}
                  className={`px-4 py-2 rounded-none font-bold cursor-pointer transition-all ${
                    galleryFilter === filter
                      ? 'bg-amber-500 text-[#0A0A0A] shadow'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Before & After Restoration Slider */}
          <ImageComparisonSlider />

          {/* Gallery Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                className="bg-[#0F0F0F] border border-white/10 rounded-none overflow-hidden group hover:border-amber-500/30 transition-all flex flex-col justify-between"
              >
                {/* Visual Image container */}
                <div className="relative aspect-video overflow-hidden bg-black border-b border-white/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                  />
                  <div className="absolute top-2 left-2 flex gap-1 font-mono text-[9px]">
                    <span className="bg-black/95 border border-white/20 text-white/90 px-2.5 py-0.5 rounded-none font-bold uppercase tracking-wider inline-block">
                      {item.technique} Welding
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase block">
                      {item.location}
                    </span>
                    <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-slate-100 group-hover:text-amber-500 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-white/60 text-xs leading-relaxed font-light line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/40 uppercase tracking-widest">
                    <span>Base: {item.material}</span>
                    <span className="text-amber-500 hover:underline cursor-pointer font-bold">Details</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. AWS Certifications & Mobile Power Trust Grid */}
      <section className="py-20 bg-[#0F0F0F] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="space-y-4 pb-6 md:pb-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-serif font-bold text-base uppercase tracking-wider">
                  AWS Certified Fabricators
                </h4>
              </div>
              <p className="text-white/60 text-xs leading-relaxed max-w-sm font-light">
                We maintain active AWS D1.1 (Structural Carbon Steel) certifications. Whether doing residential security gates or commercial steel beam trusses, we conform legally to structural load specifications.
              </p>
            </div>

            <div className="space-y-4 pt-6 md:pt-0 md:pl-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                  <Truck className="w-5 h-5" />
                </div>
                <h4 className="font-serif font-bold text-base uppercase tracking-wider">
                  Standalone Genset Power
                </h4>
              </div>
              <p className="text-white/60 text-xs leading-relaxed max-w-sm font-light">
                No reliable power outlet on your building? No worries. Our custom repair truck utilizes a high-output standalone diesel welding generator, providing 10,000 watts of auxiliary power to run TIG or heavy dual-shield MIG systems.
              </p>
            </div>

            <div className="space-y-4 pt-6 md:pt-0 md:pl-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                  <Flame className="w-5 h-5" />
                </div>
                <h4 className="font-serif font-bold text-base uppercase tracking-wider">
                  Advanced Metallurgy
                </h4>
              </div>
              <p className="text-white/60 text-xs leading-relaxed max-w-sm font-light">
                We never cold-weld cracked machinery or lay beads directly on rusted metal. We use high-speed carbon grinding discs to route fracture channels, pre-heat cast alloys using laser indicators, and post-quench properly to avoid brittleness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Testimonials Section */}
      <section className="py-24 bg-[#0A0A0A] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="font-mono text-[10px] text-amber-500 uppercase tracking-widest bg-amber-500/10 rounded-none px-3 py-1 inline-block border border-amber-500/20">
              STRUCTURAL INTEGRITY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight">
              Testimonials from <span className="italic text-amber-500 font-serif">Industry Leaders</span>
            </h2>
            <p className="text-white/60 text-sm leading-relaxed font-light">
              We stand proudly behind our integrity. Check out what general contractors, businesses, and residential owners say about Apex.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-[#0F0F0F] border border-white/10 p-8 rounded-none relative flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Star Rating */}
                  <div className="flex text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>

                  <p className="text-white/70 text-xs leading-relaxed italic font-light">
                    "{t.content}"
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4 mt-6 flex justify-between items-end">
                  <div>
                    <h5 className="font-serif font-bold text-xs uppercase tracking-wider text-white">
                      {t.name}
                    </h5>
                    {t.company ? (
                      <p className="text-[9px] text-white/40 font-mono mt-0.5 uppercase tracking-widest">{t.role} at {t.company}</p>
                    ) : (
                      <p className="text-[9px] text-white/40 font-mono mt-0.5 uppercase tracking-widest">{t.role}</p>
                    )}
                  </div>
                  <span className="text-[9px] font-mono text-amber-500 bg-amber-500/5 px-2.5 py-1 rounded-none border border-amber-500/20 uppercase tracking-widest">
                    {t.projectType}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ Accordion Section */}
      <section id="faq" className="py-24 bg-[#0F0F0F] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 space-y-4">
            <span className="font-mono text-[10px] text-amber-500 uppercase tracking-widest bg-amber-500/10 rounded-none px-3 py-1 inline-block border border-amber-500/20">
              KNOWLEDGE BASE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight">
              Welding & Metal <span className="italic text-amber-500">Fabrication FAQ</span>
            </h2>
            <p className="text-white/60 text-sm leading-relaxed font-light">
              Answers about mobile turnaround windows, alloy testing, code parameters, and standard scheduling.
            </p>
          </div>

          <div className="space-y-4 font-sans">
            {FAQS.map((faq, index) => {
              const fileIsExpanded = faqExpandedIdx === index;
              return (
                <div
                  key={index}
                  className="bg-[#0A0A0A] border border-white/10 rounded-none overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setFaqExpandedIdx(fileIsExpanded ? null : index)}
                    className="w-full text-left p-5 flex items-center justify-between text-white hover:text-amber-500 transition-colors gap-4 cursor-pointer"
                    aria-expanded={fileIsExpanded}
                  >
                    <span className="font-serif font-bold text-xs sm:text-sm uppercase tracking-wider">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-white/40 shrink-0 transform transition-transform ${
                        fileIsExpanded ? 'rotate-180 text-amber-500' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {fileIsExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="p-5 pt-0 border-t border-white/5 text-xs text-white/60 leading-relaxed font-light bg-[#0A0A0A] font-sans">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Interactive Quote Booking Form Module */}
      <section id="booking-block" className="py-24 bg-[#0A0A0A] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <ContactForm prefilledEstimate={syncedEstimate} />
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="bg-[#0A0A0A] text-white/40 text-xs py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Logo Brand Brandings */}
          <div className="space-y-4 lg:col-span-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-500 flex items-center justify-center text-black">
                <Flame className="w-4.5 h-4.5" />
              </div>
              <span className="font-serif font-bold text-sm text-white tracking-widest uppercase">
                APEX FABRICATORS
              </span>
            </div>
            <p className="text-white/60 text-xs leading-relaxed max-w-sm font-light">
              Premium residential ironwork repairs, gate alignments, and custom high-strength commercial metal fabrication. AWS-certified structural specialists with fully dispatchable mobile rigs.
            </p>
            <p className="text-white/30 text-[10px] font-mono leading-relaxed mt-2">
              © {new Date().getFullYear()} Apex Welding & Custom Fabrication Services. All rights reserved.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-4 font-mono text-[11px] tracking-wider lg:col-span-2">
            <h5 className="font-serif font-bold text-white text-xs tracking-widest uppercase text-amber-500">
              REPAIR SOLUTIONS
            </h5>
            <ul className="space-y-2.5 font-light text-white/60">
              <li><a href="#services-packages" className="hover:text-amber-500 transition-colors">Residential Iron Gates</a></li>
              <li><a href="#services-packages" className="hover:text-amber-500 transition-colors">Balcony Post Anchoring</a></li>
              <li><a href="#services-packages" className="hover:text-amber-500 transition-colors">Cast Iron Restoration</a></li>
              <li><a href="#services-packages" className="hover:text-amber-500 transition-colors">Heavy Equipment Hardfacing</a></li>
              <li><a href="#services-packages" className="hover:text-amber-500 transition-colors">Truck & Trailer Framing</a></li>
            </ul>
          </div>

          {/* Locations and Contact info */}
          <div className="space-y-4 font-mono text-[11px] text-white/50 tracking-wider lg:col-span-3">
            <h5 className="font-serif font-bold text-white text-xs tracking-widest uppercase text-amber-500">
              MOBILE TRUCK RUNS
            </h5>
            <div className="space-y-3 font-light text-white/60">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span>Greater Metro & Surrounding Counties</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span>Mon - Sat: 7:00 AM - 6:00 PM</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span>+1 (555) 304-WELD (9353)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span>dispatch@apex-fabricators.com</span>
              </div>
            </div>
          </div>

          {/* Dispatch Radius Map */}
          <div className="space-y-4 lg:col-span-3 md:col-span-2">
            <h5 className="font-serif font-bold text-white text-xs tracking-widest uppercase text-amber-500">
              DISPATCH RADIUS
            </h5>
            <div className="bg-[#0F0F0F] border border-white/10 p-3.5 rounded-none relative overflow-hidden group">
              {/* Map Title Card */}
              <div className="flex items-center justify-between mb-2 pb-2 border-b border-white/5 font-mono text-[9px] text-white/40 tracking-wider">
                <span>60-MILE ACTIVE ZONE</span>
                <span className="text-emerald-500 font-bold flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></span>
                  ONLINE
                </span>
              </div>
              
              {/* SVG Map Container */}
              <div className="relative aspect-[300/160] w-full overflow-hidden bg-black border border-white/5">
                <svg
                  viewBox="0 0 300 160"
                  className="w-full h-full object-cover select-none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Grid Lines (blueprint look) */}
                  <g stroke="rgba(255,255,255,0.02)" strokeWidth="0.5">
                    <line x1="0" y1="20" x2="300" y2="20" />
                    <line x1="0" y1="40" x2="300" y2="40" />
                    <line x1="0" y1="60" x2="300" y2="60" />
                    <line x1="0" y1="80" x2="300" y2="80" />
                    <line x1="0" y1="100" x2="300" y2="100" />
                    <line x1="0" y1="120" x2="300" y2="120" />
                    <line x1="0" y1="140" x2="300" y2="140" />
                    <line x1="50" y1="0" x2="50" y2="160" />
                    <line x1="100" y1="0" x2="100" y2="160" />
                    <line x1="150" y1="0" x2="150" y2="160" />
                    <line x1="200" y1="0" x2="200" y2="160" />
                    <line x1="250" y1="0" x2="250" y2="160" />
                  </g>

                  {/* River representation (organic gray-blue path) */}
                  <path
                    d="M-20,130 C40,110 90,140 130,90 C170,40 220,50 320,10"
                    fill="none"
                    stroke="rgba(255,255,255,0.03)"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M-20,130 C40,110 90,140 130,90 C170,40 220,50 320,10"
                    fill="none"
                    stroke="rgba(255,255,255,0.015)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Highway Corridors */}
                  <path
                    d="M20,10 Q140,50 280,120"
                    fill="none"
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M10,80 L290,80"
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                    strokeDasharray="2 4"
                  />
                  <path
                    d="M80,150 L220,10"
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                  />

                  {/* Minor County Boundaries */}
                  <path
                    d="M10,20 C50,10 80,45 100,50 C120,55 190,40 200,60 C210,80 250,90 290,100"
                    fill="none"
                    stroke="rgba(255,255,255,0.025)"
                    strokeWidth="1"
                  />

                  {/* Concentric Dispatch Rings */}
                  <circle
                    cx="150"
                    cy="80"
                    r="40"
                    fill="none"
                    stroke="rgba(245, 158, 11, 0.1)"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                  />
                  
                  <circle
                    cx="150"
                    cy="80"
                    r="75"
                    fill="rgba(245, 158, 11, 0.02)"
                    stroke="rgba(245, 158, 11, 0.35)"
                    strokeWidth="1.2"
                    strokeDasharray="5 4"
                  />

                  {/* Marker Labels */}
                  <text x="156" y="55" fill="rgba(245, 158, 11, 0.45)" fontSize="6" fontFamily="monospace" letterSpacing="0.1em">30MI ZONE</text>
                  <text x="156" y="15" fill="rgba(245, 158, 11, 0.65)" fontSize="6" fontFamily="monospace" letterSpacing="0.15em" fontWeight="bold">60MI DISPATCH LIMIT</text>
                  <text x="10" y="25" fill="rgba(255, 255, 255, 0.15)" fontSize="6" fontFamily="monospace" letterSpacing="0.05em">NORTH SECTION</text>
                  <text x="210" y="145" fill="rgba(255, 255, 255, 0.15)" fontSize="6" fontFamily="monospace" letterSpacing="0.05em">SURROUNDING REGIONS</text>

                  {/* Ping effect at active dispatch core */}
                  <circle cx="150" cy="80" r="14" fill="none" stroke="rgba(245, 158, 11, 0.15)" strokeWidth="1">
                    <animate attributeName="r" values="4;18;4" dur="4s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0;0.8" dur="4s" repeatCount="indefinite" />
                  </circle>
                  
                  {/* HQ core dot */}
                  <circle cx="150" cy="80" r="3.5" fill="#F59E0B" />
                  <circle cx="150" cy="80" r="1.5" fill="#ffffff" />
                  
                  {/* Label for HQ */}
                  <rect x="162" y="73" width="46" height="13" fill="#0A0A0A" stroke="rgba(245,158,11,0.4)" strokeWidth="0.5" rx="1" />
                  <text x="166" y="82" fill="#ffffff" fontSize="7" fontWeight="bold" fontFamily="monospace" letterSpacing="0.05em">APEX HQ</text>
                </svg>
                
                {/* Visual compass rose in corner */}
                <div className="absolute bottom-1.5 right-1.5 font-mono text-[6px] text-white/20 select-none flex flex-col items-center">
                  <span>N</span>
                  <div className="w-[1px] h-3 bg-white/20 my-0.5"></div>
                  <div className="relative w-1.5 h-1.5 border-t border-r border-white/20 rotate-45"></div>
                </div>
              </div>

              {/* Action Link to Google Maps */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Welding+Metal+Fabrication+Service+Metropolitan+Area"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 bg-[#0A0A0A] hover:bg-white/5 border border-white/10 hover:border-amber-500/30 text-white font-mono text-[9px] tracking-widest uppercase py-2.5 px-3 rounded-none transition-all cursor-pointer group"
              >
                <span>OPEN IN GOOGLE MAPS</span>
                <ExternalLink className="w-3 h-3 text-amber-500 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Technical standards disclaimer in bottom margins */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-12 border-t border-white/10 border-dashed text-center text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">
          All welding procedures meet or exceed ANSI/AWS D1.1 Structural Welding Steel Code. Mobile units carry full general commercial liability insurances.
        </div>
      </footer>
    </div>
  );
}

// Simple Home Icon fallback
function HomeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}
