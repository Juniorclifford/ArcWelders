import React, { useState, useRef, useEffect } from 'react';
import { ChevronsLeftRight, Hammer, HelpCircle, ShieldAlert, Sparkles } from 'lucide-react';

interface ComparisonProject {
  id: string;
  name: string;
  tagline: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImg: string;
  afterImg: string;
  impactMetric: string;
  details: string[];
}

const COMPARISON_PROJECTS: ComparisonProject[] = [
  {
    id: 'gate-restoration',
    name: 'MIG Hinge & Driveway Gate Alignment',
    tagline: 'CORRODED DECKING HINGES REPLACED & STRUCTURALLY REALIGNED',
    beforeLabel: 'BEFORE: RUST-FRACTURED MOUNT',
    afterLabel: 'AFTER: HIGH-PENETRATION BEAD',
    beforeImg: 'https://images.unsplash.com/photo-1549226162-892606558661?auto=format&fit=crop&q=80&w=800',
    afterImg: '/src/assets/images/residential_metalwork_1781866288964.jpg',
    impactMetric: '100% SECURE GEOMETRY',
    details: [
      'Grate support carbon-gouged & realigned',
      'Original fatigued steel ground-clean to base',
      'Double-run MIG fillets with prime weather coat'
    ]
  },
  {
    id: 'heavy-bucket',
    name: 'Loader Bucket Heavy Structural Gussets',
    tagline: 'PRE-HEAT & SMAW DEEP V-GROOVE MULTI-PASS COMPLIANCE',
    beforeLabel: 'BEFORE: FRACTURED EXCAVATOR LIP',
    afterLabel: 'AFTER: HARD-FACING WEAR-PLATES',
    beforeImg: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
    afterImg: '/src/assets/images/commercial_metalwork_1781866300471.jpg',
    impactMetric: 'AWS D1.1 COMPLIANT C-GROOVES',
    details: [
      'Excavated carbon fissure seam line',
      'Nickel-alloy build-up for shock absorption',
      'Thick armor plate additions for severe soil scrape'
    ]
  },
  {
    id: 'sanitary-tig',
    name: 'Waterfront Balcony Rail Stabilizer',
    tagline: 'PITTED STAINLESS RESTORED WITH BALANCED PURGE TIG',
    beforeLabel: 'BEFORE: SEA-SALT PITTED POST',
    afterLabel: 'AFTER: SEAMLESS SANITARY WELD',
    beforeImg: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800',
    afterImg: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800',
    impactMetric: 'ULTIMATE WATERPROOF SHEAR RESIST',
    details: [
      'Chemical descaling & passivation rinse',
      'Solid gas-backed interior purge to avoid sugar',
      'Finished, ground to 400-grit brushed satin look'
    ]
  }
];

export function ImageComparisonSlider() {
  const [activeProject, setActiveProject] = useState<ComparisonProject>(COMPARISON_PROJECTS[0]);
  const [sliderPosition, setSliderPosition] = useState<number>(45); // 0 to 100 percentage
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [containerSize, setContainerSize] = useState({ width: 600, height: 375 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Keep dimensions synced
  useEffect(() => {
    if (!containerRef.current) return;
    
    const updateSize = () => {
      if (containerRef.current) {
        setContainerSize({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    updateSize();

    const observer = new ResizeObserver(() => {
      updateSize();
    });
    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Handle core sizing/positioning calculations during tracking
  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches[0]) {
      updatePosition(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    updatePosition(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Add event listeners on global window when dragging to guarantee uninterrupted tracking
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove, { passive: true });
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const startDrag = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(true);
    let clientX = 0;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }
    updatePosition(clientX);
  };

  return (
    <div id="weld-reconstruction-slider" className="bg-[#111111] border border-white/10 p-6 md:p-8 rounded-none mb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Project Selector & Explainer Block */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-mono text-[9px] text-amber-500 tracking-widest uppercase font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Benchmarks</span>
            </div>
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-white uppercase tracking-wider">
              Before & After <span className="italic text-amber-500 font-serif font-light">Structure Restoration</span>
            </h3>
            <p className="text-white/60 text-xs leading-relaxed font-light">
              Rusty fatigue plates, sheared load brackets, and weather-corroded residential structures are completely revived under professional standards. Use our physical slider on the right to compare.
            </p>
          </div>

          {/* Selector Actions */}
          <div className="space-y-2">
            <span className="font-mono text-[9px] text-white/40 tracking-wider block uppercase font-semibold">
              SELECT WELD SPECIFICATION:
            </span>
            <div className="flex flex-col gap-2">
              {COMPARISON_PROJECTS.map((proj) => {
                const isActive = proj.id === activeProject.id;
                return (
                  <button
                    key={proj.id}
                    onClick={() => {
                      setActiveProject(proj);
                      setSliderPosition(45); // reset position naturally
                    }}
                    className={`text-left p-3 border transition-all flex items-center justify-between group cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 border-amber-500 text-black'
                        : 'bg-[#151515] border-white/5 hover:border-white/15 text-white/70 hover:text-white'
                    }`}
                  >
                    <div>
                      <h5 className="font-serif text-xs font-bold uppercase tracking-wider">{proj.name}</h5>
                      <span className={`font-mono text-[8px] tracking-wider block mt-0.5 ${isActive ? 'text-black/60' : 'text-white/30'}`}>
                        {proj.impactMetric}
                      </span>
                    </div>
                    <Hammer className={`w-3.5 h-3.5 transition-transform group-hover:-rotate-12 ${isActive ? 'text-black' : 'text-amber-500/50'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technical Specs & Impact Checklist */}
          <div className="bg-black/40 border border-white/5 p-4 space-y-3 font-mono text-[9px] tracking-widest text-white/50 uppercase">
            <div className="flex items-center gap-2 text-white border-b border-white/5 pb-2">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-bold">COMPLETED PROTOCOLS:</span>
            </div>
            <ul className="space-y-2">
              {activeProject.details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-500 mt-0.5">•</span>
                  <span className="leading-normal">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The Interactive Comparison Container */}
        <div className="lg:col-span-7 space-y-3">
          <div
            ref={containerRef}
            onMouseDown={startDrag}
            onTouchStart={startDrag}
            className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-black cursor-ew-resize select-none group"
          >
            {/* Base Image (Before State - Right Side) */}
            <img
              src={activeProject.beforeImg}
              alt="Before Restoration"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-90 filter"
            />
            
            {/* Clipping Mask Image (After State - Left Side) */}
            <div
              className="absolute top-0 bottom-0 left-0 right-0 overflow-hidden"
              style={{ width: `${sliderPosition}%`, transition: isDragging ? 'none' : 'width 0.15s ease-out' }}
            >
              <img
                src={activeProject.afterImg}
                alt="After Restoration"
                referrerPolicy="no-referrer"
                className="absolute top-0 left-0 h-full max-w-none object-cover"
                style={{
                  width: containerSize.width,
                  height: containerSize.height
                }}
              />
            </div>

            {/* Before Tag (Bottom Left) */}
            <div className="absolute top-3 left-3 bg-black/95 border border-red-500/30 text-red-500 rounded-none px-2 py-1 font-mono text-[8px] tracking-wider font-bold">
              {activeProject.beforeLabel}
            </div>

            {/* After Tag (Bottom Right) */}
            <div className="absolute top-3 right-3 bg-black/95 border border-emerald-500/30 text-emerald-500 rounded-none px-2 py-1 font-mono text-[8px] tracking-wider font-bold text-right">
              {activeProject.afterLabel}
            </div>

            {/* Splitter Line Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-amber-500 cursor-ew-resize flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPosition}%`, transition: isDragging ? 'none' : 'left 0.15s ease-out' }}
            >
              <div className="w-7 h-7 rounded-full bg-amber-500 border-2 border-black flex items-center justify-center text-black shadow-lg pointer-events-auto transform -translate-x-1/2">
                <ChevronsLeftRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Quick Helper Floating Overlay */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#0A0A0A]/95 border border-white/10 px-3 py-1.5 flex items-center gap-1.5 rounded-none font-mono text-[8px] tracking-widest text-white/40 uppercase">
              <HelpCircle className="w-3 h-3 text-amber-500" />
              <span>Drag Center handle to Compare welding pass</span>
            </div>
          </div>

          {/* Metadata tagline below image frame */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-white/5 pt-3 font-mono text-[9px] text-white/30 tracking-wider">
            <span className="text-amber-500/70 font-semibold">{activeProject.tagline}</span>
            <span className="mt-1 sm:mt-0 font-bold text-white/20">AWS REPAIR NO: #{activeProject.id.toUpperCase()}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
