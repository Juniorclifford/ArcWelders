/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ServiceCategory = 'residential' | 'commercial' | 'both';

export type WeldTechnique = 'MIG' | 'TIG' | 'Stick' | 'Dual-Shield Code Welding';

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: ServiceCategory;
  repairExamples: string[];
  icon: string; // lucide icon name
  highlights: string[];
}

export interface MaterialSpec {
  id: string;
  name: string;
  description: string;
  difficultyMultiplier: number; // TIG/special gas adjustments
  thicknessRange: string;
}

export interface ProjectType {
  id: string;
  name: string;
  basePrice: number;
  unitLabel: string;
  unitPrice: number;
  category: ServiceCategory;
  icon: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  description: string;
  material: string;
  technique: WeldTechnique;
  category: 'residential' | 'commercial';
  location: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
  projectType: string;
}

export interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: 'residential' | 'commercial';
  projectTypeId: string;
  materialId: string;
  thickness: string;
  urgency: 'routine' | 'urgent' | 'emergency';
  description: string;
  dimensions: {
    length?: number;
    width?: number;
    height?: number;
  };
}
