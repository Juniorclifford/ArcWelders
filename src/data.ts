/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, MaterialSpec, ProjectType, GalleryItem, Testimonial } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'res-gates',
    title: 'Custom Gates & Railing Repairs',
    shortDescription: 'Restore structural integrity and finish for steel gates, railings, and security bars.',
    fullDescription: 'We specialize in repairing rusted or damaged gates, sagging fences, and wobbly handrails. Our service includes cutting out compromised metal sections, solidifying structural anchorage, custom-fabricating replacement components, and applying protective primer to guard against weathering.',
    category: 'residential',
    repairExamples: [
      'Sagging gate hinge replacement & reinforcement',
      'Wobbly balcony railing post re-anchoring',
      'Corroded picket replacement',
      'Driveway gate frame straightening'
    ],
    icon: 'Shield',
    highlights: ['Rust Treatment & Prevention', 'On-Site Mobile Setup', 'Code-Compliant Baluster Gaps']
  },
  {
    id: 'res-furniture',
    title: 'Residential Structural & Furniture Repair',
    shortDescription: 'Precision welding to restore custom steel/brass furniture, structural posts, and utility items.',
    fullDescription: 'From vintage cast iron fireplace inserts to structural patio support columns, we handle fine and heavy residential metal repair with matching aesthetics. We use TIG welding for pristine, seamless welds on high-visibility household metal fixtures.',
    category: 'residential',
    repairExamples: [
      'Cast iron patio chair leg re-attachment',
      'Structural steel porch header repairs',
      'Custom mower/trailer handle welding',
      'Wrought iron decor revitalization'
    ],
    icon: 'Hammer',
    highlights: ['Color-Matched TIG Grinds', 'Cast Iron Preheating Expertise', 'Structural Integrity Restoration']
  },
  {
    id: 'comm-equipment',
    title: 'Heavy Equipment & Fleet Repair',
    shortDescription: 'Durable stick welding & hard-facing to repair excavation machinery, buckets, and commercial trucks.',
    fullDescription: 'Minimize operational downtime with ultra-tough structural repairs. We weld heavy plate, apply thick hard-facing to prevent abrasive wear, and reinforce high-stress fracture points on loaders, excavators, and dump trailers. We offer field welding capabilities directly to your job site.',
    category: 'commercial',
    repairExamples: [
      'Excavator bucket cracked weld repairs & gusset additions',
      'Loader blade hard-facing (abrasion-resistant beads)',
      'Dump truck gate hinge rebuilding',
      'Heavy trailer frame reinforcement'
    ],
    icon: 'Truck',
    highlights: ['AWS D1.1 Structural Certified', 'High-Strength SMAW (Stick) Welds', 'On-Site 24/7 Dispatch Potential']
  },
  {
    id: 'comm-architectural',
    title: 'Commercial Storefronts & Structural Supports',
    shortDescription: 'Custom brackets, storefront frame reinforcement, and structural columns for commercial builds.',
    fullDescription: 'Tailored fabrication and modifications for retail, warehouse, and office layouts. We weld heavy industrial steel frames, configure bespoke brackets, and repair structural entry components, loading dock doors, and heavy steel security screens.',
    category: 'commercial',
    repairExamples: [
      'Bollard installation & concrete core anchoring',
      'Loading dock leveler ramp frame welding',
      'Bespoke counter brackets & structural cantilevers',
      'Warehouse shelving & rack structural repairs'
    ],
    icon: 'Building2',
    highlights: ['Precision Cut on Site', 'Industrial Epoxy Finishing', 'Anchorage Engineering Specs']
  },
  {
    id: 'comm-piping',
    title: 'Custom Brackets & Utility Piping',
    shortDescription: 'Custom support setups, industrial brackets, and non-pressure pipe manifold fabrications.',
    fullDescription: 'High-quality fabrication of production line accessories, bracket grids, and steel support systems. We utilize TIG and MIG welding to achieve tight tolerances and clean finishes for high-strength utility and structural layouts.',
    category: 'commercial',
    repairExamples: [
      'Piping hanger bracket grids',
      'Heavy-duty industrial workstation framing',
      'Bespoke steel equipment stands',
      'Conveyor frame extensions & guide rails'
    ],
    icon: 'Wrench',
    highlights: ['Ultra-Tight CAD Tolerances', 'Stainless Steel Passivation', 'Clean TIG Welding Detail']
  }
];

export const MATERIALS: MaterialSpec[] = [
  {
    id: 'carbon-steel',
    name: 'Carbon Steel (A36/Mild Steel)',
    description: 'The industrial standard for heavy structures, gates, frames, and commercial hardware. Offers immense strength and reliable repairs.',
    difficultyMultiplier: 1.0,
    thicknessRange: '16 Gauge to 1" Solid Plate'
  },
  {
    id: 'stainless-steel',
    name: 'Stainless Steel (304 / 316 Grade)',
    description: 'Corrosion-proof alloy. Ideal for coastal homes, railings, commercial kitchens, food prep areas, and marine brackets. Weld with active gas purging.',
    difficultyMultiplier: 1.35,
    thicknessRange: '20 Gauge to 1/2" Plate'
  },
  {
    id: 'aluminum',
    name: 'Aluminum (5052 / 6061 Alloys)',
    description: 'Ultra-lightweight and strong. Excellent for truck bodies, trailers, boat hulls, and architectural trim. TIG or spool gun MIG required.',
    difficultyMultiplier: 1.45,
    thicknessRange: '1/16" Sheet to 3/8" structural extrusions'
  },
  {
    id: 'cast-iron',
    name: 'Cast Iron (Machinery/Vintage Rails)',
    description: 'Extremely brittle and requires advanced thermal controls. We pre-heat and post-cool with specialized high-nickel alloy rods to avoid cracking.',
    difficultyMultiplier: 1.70,
    thicknessRange: 'Specialized (pumps, castings, antique frames)'
  }
];

export const PROJECT_TYPES: ProjectType[] = [
  {
    id: 'proj-gate-repair',
    name: 'Residential Gate / Hinge Alignment & Welding',
    basePrice: 180,
    unitLabel: 'hinges/joints',
    unitPrice: 65,
    category: 'residential',
    icon: 'DoorClosed'
  },
  {
    id: 'proj-railing-stabilize',
    name: 'Balcony or Deck Railing Stabilization',
    basePrice: 220,
    unitLabel: 'posts to anchor',
    unitPrice: 85,
    category: 'residential',
    icon: 'Activity'
  },
  {
    id: 'proj-furniture-fine',
    name: 'Fine TIG Metal Furniture Repair',
    basePrice: 130,
    unitLabel: 'weld nodes',
    unitPrice: 40,
    category: 'residential',
    icon: 'Spade'
  },
  {
    id: 'proj-loader-bucket',
    name: 'Loader Bucket Crack Repair & gussets',
    basePrice: 380,
    unitLabel: 'linear inches of weld',
    unitPrice: 12,
    category: 'commercial',
    icon: 'Scaling'
  },
  {
    id: 'proj-trailer-frame',
    name: 'Utility or Dump Trailer Frame Weld Restoration',
    basePrice: 320,
    unitLabel: 'reinforced stress gussets',
    unitPrice: 50,
    category: 'commercial',
    icon: 'Layers'
  },
  {
    id: 'proj-custom-brackets',
    name: 'Heavy Duty Structural Support Brackets',
    basePrice: 200,
    unitLabel: 'custom brackets',
    unitPrice: 75,
    category: 'both',
    icon: 'Binary'
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Custom Double-Driveway Security Gates',
    image: '/src/assets/images/residential_metalwork_1781866288964.jpg',
    description: 'A structural, sleek entryway configured for automatic operators. Clean geometric alignment with black satin powder coating.',
    material: 'Carbon Steel',
    technique: 'MIG',
    category: 'residential',
    location: 'Metro Residential Estates'
  },
  {
    id: 'gal-2',
    title: 'Industrial Heavy Equipment Reinforcement',
    image: '/src/assets/images/commercial_metalwork_1781866300471.jpg',
    description: 'Stick welding on a commercial excavator loader bucket, adding heavy wear-plates and custom gussets under professional code specifications.',
    material: 'A36 Heavy Plate',
    technique: 'Stick',
    category: 'commercial',
    location: 'Excavation & Aggregate Yard'
  },
  {
    id: 'gal-3',
    title: 'Architectural Stainless Railing TIG Weld',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800',
    description: 'Precision sanitary TIG welding on brushed stainless balcony railings. Seamless welds grounded smooth for mirror perfection.',
    material: '316 Marine Stainless Steel',
    technique: 'TIG',
    category: 'residential',
    location: 'Coastal Residence Waterfront'
  },
  {
    id: 'gal-4',
    title: 'Warehouse Security Gate Remodeling',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
    description: 'Heavy duty carbon steel overhead frame custom welded to handle electric rolling gates in a commercial warehouse.',
    material: 'A36 Steel Beams',
    technique: 'Dual-Shield Code Welding',
    category: 'commercial',
    location: 'Distribution Depot'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Mark Henderson',
    role: 'Homeowner',
    content: 'Our heavy driveway gate was sagging and practically scraping the concrete. They came out with a mobile welding rig, realigned the frame, cut and replaced the rusted hinge pins with heavy-duty greaseable hinges, and repainted it. It swings effortlessly now. Exceptional precision!',
    rating: 5,
    projectType: 'Driveway Hinge Alignment'
  },
  {
    id: 't-2',
    name: 'Sarah Jenkins',
    role: 'Operations Director',
    company: 'Apex Aggregates & Excavation',
    content: 'We had a critical crack in a dump trailer frame during peak season. They responded instantly. Welded deep v-groove joints using multi-pass stick welding and added heavy reinforce wrapper plates. Stronger than the factory welds! Minimal downtime, highly recommend.',
    rating: 5,
    projectType: 'Heavy Equipment Frame Welding'
  },
  {
    id: 't-3',
    name: 'David Torres',
    role: 'Custom Contractor',
    company: 'Torres Modern Builds',
    content: 'I specify very high tolerances for our architectural listings. Their clean TIG welds on brushed aluminum and custom steel handrails are flawless. No warping, beautiful stack-of-dimes look, and absolute professional conduct on project schedules.',
    rating: 5,
    projectType: 'Sanitary TIG Railings'
  }
];

export const FAQS = [
  {
    q: 'Do you offer mobile or on-site welding?',
    a: 'Yes, we are fully equipped for mobile welding. Our service truck has an independent generator, professional stick/MIG/TIG welders, oxy-fuel cutting equipment, and pre-heat setups. We can weld directly on-site at your home, retail center, agricultural yard, or construction site.'
  },
  {
    q: 'What types of metals can you weld and fabricated?',
    a: 'We work extensively with Carbon Steel (Mild Steel), Stainless Steel (304 / 316), and Aluminum. We are also expert in rebuilding Cast Iron structures (which requires specialized multi-stage preheat cycles).'
  },
  {
    q: 'What certifications do your welding processes carry?',
    a: 'All our structural welds follow ANSI/AWS standards (such as AWS D1.1 for Structural Carbon Steel and AWS D1.2 for Aluminum). Our welds are structurally engineered for ultimate loading capacity.'
  },
  {
    q: 'How does your estimator tool calculate quotes?',
    a: 'Our online calculator provides an upfront structural planning guide based on a baseline trip charge/initial weld setup, the exact material difficulty factor (TIG argon shielding/aluminum oxide stripping takes extra specialized equipment and runtime), and specific project elements. To secure a firm binding quote, submit your contact details and a photo of your metal component.'
  }
];
