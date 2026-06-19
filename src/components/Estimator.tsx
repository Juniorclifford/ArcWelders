/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { MATERIALS, PROJECT_TYPES } from '../data';
import { ProjectType, MaterialSpec } from '../types';
import { Calculator, Sparkles, ShieldCheck, Flame, Scale, HelpCircle } from 'lucide-react';

interface EstimatorProps {
  onQuoteSubmit?: (details: any) => void;
}

export default function Estimator({ onQuoteSubmit }: EstimatorProps) {
  // States
  const [selectedCategory, setSelectedCategory] = useState<'residential' | 'commercial'>('residential');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('carbon-steel');
  const [quantity, setQuantity] = useState<number>(3);
  const [urgency, setUrgency] = useState<'routine' | 'urgent' | 'emergency'>('routine');
  const [showExplanation, setShowExplanation] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Filter project types based on selected Category and 'both'
  const filteredProjectTypes = useMemo(() => {
    return PROJECT_TYPES.filter(
      p => p.category === selectedCategory || p.category === 'both'
    );
  }, [selectedCategory]);

  // Set default project type when category changes
  React.useEffect(() => {
    if (filteredProjectTypes.length > 0) {
      setSelectedProjectId(filteredProjectTypes[0].id);
    }
  }, [selectedCategory, filteredProjectTypes]);

  const activeProject = useMemo(() => {
    return PROJECT_TYPES.find(p => p.id === selectedProjectId) || PROJECT_TYPES[0];
  }, [selectedProjectId]);

  const activeMaterial = useMemo(() => {
    return MATERIALS.find(m => m.id === selectedMaterialId) || MATERIALS[0];
  }, [selectedMaterialId]);

  // Adjusted slider constraints depending on unit label
  const sliderMin = 1;
  const sliderMax = activeProject?.unitLabel.includes('inch') ? 100 : 15;

  // Recalculate quantity if it exceeds bounds for a newly selected project
  React.useEffect(() => {
    if (quantity > sliderMax) {
      setQuantity(Math.floor(sliderMax / 2) || 12);
    }
  }, [selectedProjectId, sliderMax]);

  // Financial calculations
  const Pricing = useMemo(() => {
    if (!activeProject || !activeMaterial) return { base: 0, scale: 0, materialMultiplier: 1, urgencyCost: 0, subtotal: 0, total: 0 };
    
    const base = activeProject.basePrice;
    const scale = activeProject.unitPrice * quantity;
    const materialMultiplier = activeMaterial.difficultyMultiplier;
    
    let urgencyCost = 0;
    if (urgency === 'urgent') urgencyCost = (base + scale) * 0.25; // +25%
    if (urgency === 'emergency') urgencyCost = 250; // Flat mob fee for instant response

    const subtotal = (base + scale) * materialMultiplier;
    const total = subtotal + urgencyCost;

    return {
      base: Math.round(base),
      scale: Math.round(scale),
      materialMultiplier,
      materialSurcharge: Math.round((base + scale) * (materialMultiplier - 1)),
      urgencyCost: Math.round(urgencyCost),
      total: Math.round(total)
    };
  }, [activeProject, activeMaterial, quantity, urgency]);

  const handleApplyEstimate = () => {
    setSubmitted(true);
    if (onQuoteSubmit) {
      onQuoteSubmit({
        projectName: activeProject.name,
        materialName: activeMaterial.name,
        quantity: quantity,
        unitLabel: activeProject.unitLabel,
        urgency: urgency,
        totalEstimate: Pricing.total
      });
    }
  };

  return (
    <div id="cost-estimator" className="bg-[#0A0A0A] rounded-none border border-white/10 p-6 lg:p-8 shadow-2xl overflow-hidden relative">
      {/* Glow highlight */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/10 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2 text-amber-500 font-mono text-[10px] uppercase tracking-widest mb-1 font-bold">
            <Calculator className="w-3.5 h-3.5" />
            <span>Valuation Matrix</span>
          </div>
          <h3 className="font-serif text-2xl lg:text-3xl font-normal text-white">
            Calculate Repair <span className="italic text-amber-500 font-serif">Estimates</span>
          </h3>
        </div>
        <button
          onClick={() => setShowExplanation(!showExplanation)}
          className="mt-2 md:mt-0 flex items-center gap-1.5 text-white/50 hover:text-white font-mono text-[10px] tracking-widest uppercase cursor-pointer border border-white/10 px-4 py-2 rounded-none bg-[#0F0F0F] transition-all"
        >
          <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
          <span>{showExplanation ? 'Hide Rules' : 'Compliance Math'}</span>
        </button>
      </div>

      {showExplanation && (
        <div className="mb-6 p-5 bg-[#0F0F0F] border-l border-amber-500 rounded-none text-white/70 text-xs leading-relaxed space-y-2 font-sans font-light animate-fadeIn">
          <p className="font-bold text-white uppercase tracking-wider font-mono text-[10px]">Metalworking Calculations & AWS Standard basis:</p>
          <p>
            1. **Base Mobilization & Setup:** Includes AWS certification matching, consumables (Shielding shielding gas Argon-CO1/pure Argon), consumables (E7018 stick or ER70S-6 wire), and weld preparation (grinding mill scale, chamfering thick materials).
          </p>
          <p>
            2. **Alloy Multiplier:** Mild Steel is defined as 1.0. Aluminum (1.45x) and Stainless Steel (1.35x) require specialized TIG equipment and slower arc runtimes. Cast Iron (1.70x) requires intensive thermal preheating and post-cool blankets.
          </p>
          <p>
            3. **Urgency Rate:** Extreme weekend or emergency callouts require immediate truck mobilization, yielding standard surcharge rates.
          </p>
        </div>
      )}

      {/* Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Controls */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Category Switcher */}
          <div>
            <label className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
              1. Project Scope Category
            </label>
            <div className="grid grid-cols-2 gap-2 bg-[#0F0F0F] p-1 rounded-none border border-white/10">
              <button
                type="button"
                onClick={() => setSelectedCategory('residential')}
                className={`py-2.5 px-3 rounded-none font-mono text-[10px] font-bold tracking-widest uppercase transition-all cursor-pointer ${
                  selectedCategory === 'residential'
                    ? 'bg-amber-500 text-[#0A0A0A] shadow-md'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                Residential
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('commercial')}
                className={`py-2.5 px-3 rounded-none font-mono text-[10px] font-bold tracking-widest uppercase transition-all cursor-pointer ${
                  selectedCategory === 'commercial'
                    ? 'bg-white/10 text-white shadow-md'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                Commercial Rig
              </button>
            </div>
          </div>

          {/* 2. Project Selector */}
          <div>
            <label className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
              2. Typical Project Target
            </label>
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="w-full bg-[#0F0F0F] border border-white/10 text-white text-xs rounded-none px-4 py-3.5 focus:outline-none focus:border-amber-500/50 uppercase tracking-widest font-mono transition-colors"
            >
              {filteredProjectTypes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Material Selector */}
          <div>
            <label className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
              3. Metallurgical Spec
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MATERIALS.map((material) => (
                <button
                  key={material.id}
                  type="button"
                  onClick={() => setSelectedMaterialId(material.id)}
                  className={`p-4 rounded-none border text-left transition-all flex flex-col justify-between cursor-pointer ${
                    selectedMaterialId === material.id
                      ? 'border-amber-500 bg-amber-500/5 shadow-inner'
                      : 'border-white/10 bg-[#0F0F0F] hover:border-white/20'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="font-serif font-bold text-xs uppercase tracking-wider text-slate-200">
                      {material.name}
                    </span>
                    <span className="font-mono text-[8px] tracking-wider uppercase px-2 py-0.5 rounded-none bg-amber-500/10 text-amber-500">
                      {material.difficultyMultiplier === 1.0 ? 'Carbon' : `${material.difficultyMultiplier}x Diff`}
                    </span>
                  </div>
                  <span className="text-[11px] text-white/50 mt-2 font-light line-clamp-1">
                    {material.description}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Measurement Sliders */}
          {activeProject && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-white/40 font-mono text-[9px] uppercase tracking-widest font-bold">
                  4. Dimensional scale estimate
                </label>
                <span className="text-amber-500 font-mono text-[10px] font-bold bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-none">
                  {quantity} {activeProject.unitLabel}
                </span>
              </div>
              <input
                type="range"
                min={sliderMin}
                max={sliderMax}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full h-1 bg-white/10 appearance-none cursor-pointer accent-amber-500 focus:outline-none"
              />
              <div className="flex justify-between text-[9px] text-white/30 font-mono mt-1 uppercase tracking-wider">
                <span>Min: {sliderMin}</span>
                <span>Max: {sliderMax}</span>
              </div>
            </div>
          )}

          {/* 5. Urgency Selection */}
          <div>
            <label className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
              5. Priority turnaround & Emergency runs
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['routine', 'urgent', 'emergency'] as const).map((u) => {
                const colors = {
                  routine: { border: 'border-white/10 hover:border-white/20', active: 'border-amber-500/50 bg-amber-500/5 text-amber-500', label: 'Standard Run' },
                  urgent: { border: 'border-white/10 hover:border-white/20', active: 'border-amber-500 bg-amber-500/10 text-amber-400', label: 'Urgent (48-hr)' },
                  emergency: { border: 'border-white/10 hover:border-white/20', active: 'border-amber-500 bg-amber-500/20 text-amber-500 font-bold', label: 'Priority Dispatch' }
                };
                return (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUrgency(u)}
                    className={`py-3 px-2 rounded-none text-[10px] font-bold uppercase tracking-widest border font-mono transition-all cursor-pointer ${
                      urgency === u ? colors[u].active : `${colors[u].border} text-white/40 bg-[#0F0F0F]`
                    }`}
                  >
                    {colors[u].label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Custom Quote Sheet */}
        <div className="lg:col-span-5 bg-[#0F0F0F] rounded-none border border-white/10 p-6 space-y-6 relative flex flex-col justify-between self-stretch">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>

          <div>
            <span className="text-[9px] font-mono tracking-widest text-[#0A0A0A] bg-amber-500 font-bold px-3 py-1.5 inline-block uppercase mb-4 rounded-none">
              VALUATION TICKET
            </span>

            {/* Itemized Calculation sheet */}
            <div className="space-y-4 text-xs font-sans">
              <div className="border-b border-white/10 pb-3">
                <span className="text-[9px] text-white/40 font-mono uppercase tracking-widest">Configuration target:</span>
                <p className="font-serif font-bold text-sm text-white uppercase tracking-wider mt-1">
                  {activeProject?.name}
                </p>
                <div className="flex justify-between text-white/60 mt-2 font-mono text-[10px] uppercase tracking-wider">
                  <span>Alloy: {activeMaterial?.name}</span>
                  <span>Scale: {quantity} {activeProject?.unitLabel}</span>
                </div>
              </div>

              {/* Math breakdown */}
              <div className="space-y-2.5 border-b border-white/10 pb-3 font-mono text-[11px] tracking-wider text-white/60">
                <div className="flex justify-between">
                  <span>Mobilization base setup:</span>
                  <span className="text-white">${Pricing.base}</span>
                </div>
                <div className="flex justify-between">
                  <span>Weld Arc Operations ({quantity} units):</span>
                  <span className="text-white">${Pricing.scale}</span>
                </div>
                {Pricing.materialSurcharge > 0 && (
                  <div className="flex justify-between text-amber-500 font-bold">
                    <span>Metallurgical index surcharge:</span>
                    <span>+${Pricing.materialSurcharge}</span>
                  </div>
                )}
                {Pricing.urgencyCost > 0 && (
                  <div className="flex justify-between text-amber-500 font-bold">
                    <span>Emergency Priority rig dispatch:</span>
                    <span>+${Pricing.urgencyCost}</span>
                  </div>
                )}
              </div>

              {/* Estimator disclaimer */}
              <div className="bg-[#0A0A0A] p-4 rounded-none border border-white/5 text-white/40 text-[10px] leading-relaxed flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="font-light">
                  Calculated based on average steel/alloy rates. Actual binding quotes require a brief virtual video audit or high-res photo overview via structural messaging.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <div className="flex items-baseline justify-between mb-4">
              <span className="font-mono text-[9px] text-white/40 font-bold tracking-widest uppercase">
                BUDGET PLAN:
              </span>
              <div className="text-right">
                <div className="font-serif text-3xl font-bold text-amber-500">
                  ${Pricing.total}
                </div>
                <span className="text-[9px] text-white/40 font-mono uppercase tracking-widest">
                  ESTIMATED VALUE
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleApplyEstimate}
              className="w-full bg-amber-500 hover:bg-amber-400 text-[#0A0A0A] font-mono text-[10px] font-bold tracking-widest uppercase py-4 px-5 rounded-none cursor-pointer shadow transition-all flex items-center justify-center gap-2"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>Apply to Booking Form</span>
            </button>

            {submitted && (
              <p className="text-[10px] text-amber-500 text-center font-mono mt-3 uppercase tracking-wider animate-pulse font-bold">
                ✓ Value set! Please type and submit message below.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
