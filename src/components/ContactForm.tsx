/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { MATERIALS, PROJECT_TYPES } from '../data';
import { ShieldAlert, Send, FileCode, CheckCircle2, CloudUpload, Sparkles, PhoneCall } from 'lucide-react';

interface ContactFormProps {
  prefilledEstimate?: {
    projectName: string;
    materialName: string;
    quantity: number;
    unitLabel: string;
    urgency: string;
    totalEstimate: number;
  } | null;
}

export default function ContactForm({ prefilledEstimate }: ContactFormProps) {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'residential',
    projectType: 'proj-gate-repair',
    material: 'carbon-steel',
    dimensions: '',
    urgency: 'routine',
    description: '',
    notifyChecked: true
  });

  // Custom File Upload states and drag-and-drop refs
  const [files, setFiles] = useState<{ name: string; size: string; preview: string | null }[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Success state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync pricing estimates when updated in parent component
  React.useEffect(() => {
    if (prefilledEstimate) {
      const matchProject = PROJECT_TYPES.find(p => p.name === prefilledEstimate.projectName);
      const matchMaterial = MATERIALS.find(m => m.name === prefilledEstimate.materialName);
      
      setFormData(prev => ({
        ...prev,
        category: matchProject?.category === 'both' ? 'residential' : (matchProject?.category || 'residential'),
        projectType: matchProject?.id || prev.projectType,
        material: matchMaterial?.id || prev.material,
        urgency: prefilledEstimate.urgency,
        description: `Estimated via calculator: ${prefilledEstimate.quantity} ${prefilledEstimate.unitLabel} under standard alloy coefficients. [Budget Indicator: $${prefilledEstimate.totalEstimate}]`
      }));
    }
  }, [prefilledEstimate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Drag and Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
  };

  const processUploadedFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    
    const newFilesArray = Array.from(fileList).map(file => {
      const sizeStr = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
      let previewUrl: string | null = null;
      if (file.type.startsWith('image/')) {
        previewUrl = URL.createObjectURL(file);
      }
      return {
        name: file.name,
        size: sizeStr,
        preview: previewUrl
      };
    });

    setFiles(prev => [...prev, ...newFilesArray]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    processUploadedFiles(e.dataTransfer.files);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    processUploadedFiles(e.target.files);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const removeFile = (indexToRemove: number) => {
    setFiles(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;

    setLoading(true);
    // Simulate AWS-certified repair dispatcher review timeline
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div id="contact-booking" className="bg-[#0A0A0A] border border-white/10 rounded-none p-6 lg:p-8 relative">
      <div className="absolute top-0 right-0 py-2.5 px-4 m-4 bg-[#0F0F0F] font-mono text-[9px] text-amber-500 border border-white/10 rounded-none flex items-center gap-2 uppercase tracking-widest font-bold">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>Truck Dispatch Active</span>
      </div>

      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="pt-4">
            <h3 className="font-serif text-xl lg:text-2xl font-normal text-white mb-2">
              Book a Service or Request <span className="italic text-amber-500">Custom Quote</span>
            </h3>
            <p className="text-xs text-white/60 leading-relaxed font-light">
              Provide your details, attach a picture of the damaged gate, railing, machinery, or custom design blueprints, and receive professional engineering design options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Contact Name */}
            <div>
              <label htmlFor="form-name" className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
                Your name *
              </label>
              <input
                id="form-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                className="w-full bg-[#0F0F0F] border border-white/10 focus:border-amber-500/50 rounded-none px-4 py-3.5 text-white text-xs font-mono focus:outline-none transition-colors"
                aria-label="Your name"
              />
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="form-email" className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
                Email Address *
              </label>
              <input
                id="form-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="john@example.com"
                className="w-full bg-[#0F0F0F] border border-white/10 focus:border-amber-500/50 rounded-none px-4 py-3.5 text-white text-xs font-mono focus:outline-none transition-colors"
                aria-label="Email Address"
              />
            </div>

            {/* Mobile / Business Phone */}
            <div>
              <label htmlFor="form-phone" className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
                Mobile Number *
              </label>
              <input
                id="form-phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="(555) 304-WELD"
                className="w-full bg-[#0F0F0F] border border-white/10 focus:border-amber-500/50 rounded-none px-4 py-3.5 text-white text-xs font-mono focus:outline-none transition-colors"
                aria-label="Mobile Number"
              />
            </div>

            {/* Dimensional Specifications */}
            <div>
              <label htmlFor="form-dimensions" className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
                Dimensions / weight guide (Optional)
              </label>
              <input
                id="form-dimensions"
                name="dimensions"
                type="text"
                value={formData.dimensions}
                onChange={handleInputChange}
                placeholder="e.g. 6ft x 8ft panel, or approx 120lbs structural bracket"
                className="w-full bg-[#0F0F0F] border border-white/10 focus:border-amber-500/50 rounded-none px-4 py-3.5 text-white text-xs font-mono focus:outline-none transition-colors"
                aria-label="Dimensions / weight guide"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category selection */}
            <div>
              <label htmlFor="form-category" className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
                Service category
              </label>
              <select
                id="form-category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full bg-[#0F0F0F] border border-white/10 focus:border-amber-500/50 text-white text-xs font-mono rounded-none px-4 py-4 focus:outline-none transition-colors uppercase tracking-wider"
                aria-label="Service category"
              >
                <option value="residential">Residential Repairs</option>
                <option value="commercial">Commercial/FLEET Services</option>
              </select>
            </div>

            {/* Urgency */}
            <div>
              <label htmlFor="form-urgency" className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
                Requested Schedule Surcharge
              </label>
              <select
                id="form-urgency"
                name="urgency"
                value={formData.urgency}
                onChange={handleInputChange}
                className="w-full bg-[#0F0F0F] border border-white/10 focus:border-amber-500/50 text-white text-xs font-mono rounded-none px-4 py-4 focus:outline-none transition-colors uppercase tracking-wider"
                aria-label="Requested Schedule Surcharge"
              >
                <option value="routine">Routine Schedule (Standard Rates)</option>
                <option value="urgent">Urgent Turnaround (Within 48 hours, +20%)</option>
                <option value="emergency">Emergency Mobilization (Priority Dispatch Truck, Surcharge)</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="form-description" className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
              Damage Description or Project Specifications *
            </label>
            <textarea
              id="form-description"
              name="description"
              required
              rows={4}
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe the rust damage, broken welds, custom bracket mounting, or raw material sizes. Let us know if you need on-site mobile welding or if you intend to bring the part to our shop..."
              className="w-full bg-[#0F0F0F] border border-white/10 focus:border-amber-500/50 rounded-none px-4 py-3.5 text-white text-xs font-mono focus:outline-none transition-colors resize-none"
              aria-label="Damage Description or Project Specifications"
            />
          </div>

          {/* File Upload Component: Supports both drag & drop AND click manual select */}
          <div>
            <label className="block text-white/40 font-mono text-[9px] uppercase tracking-widest mb-2 font-bold">
              Upload Photos of damaged metal or blueprints (Drag & Drop or Click)
            </label>
            
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={triggerFileInput}
              className={`border border-dashed rounded-none p-6 text-center cursor-pointer transition-all ${
                isDragActive
                  ? 'border-amber-500 bg-amber-500/5'
                  : 'border-white/10 bg-[#0F0F0F]/50 hover:border-white/20 hover:bg-[#0F0F0F]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf,.dwg,.dxf"
                onChange={handleFileInputChange}
                className="hidden"
              />
              
              <div className="flex flex-col items-center justify-center space-y-2.5">
                <div className="p-3 bg-[#0A0A0A] border border-white/10 rounded-none text-white/40">
                  <CloudUpload className="w-6 h-6 text-amber-500" />
                </div>
                <div className="text-xs">
                  <span className="text-white hover:underline font-mono uppercase tracking-widest text-[10px] font-bold leading-relaxed">
                    Browse local files
                  </span>{' '}
                  <span className="text-white/40 font-light">or drop photos here</span>
                </div>
                <p className="text-[9px] text-white/30 font-mono uppercase tracking-widest">
                  PNG, JPG, PDF, or DXF up to 10MB
                </p>
              </div>
            </div>

            {/* Active file list */}
            {files.length > 0 && (
              <div className="mt-3 bg-[#0F0F0F] border border-white/5 rounded-none divide-y divide-white/5">
                {files.map((file, idx) => (
                  <div key={idx} className="p-3.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      {file.preview ? (
                        <img
                          src={file.preview}
                          alt="preview"
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-none object-cover border border-white/10"
                        />
                      ) : (
                        <div className="p-2.5 bg-[#0A0A0A] rounded-none border border-white/10 text-amber-500">
                          <FileCode className="w-4 h-4" />
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-white font-mono text-[10px] uppercase tracking-wider line-clamp-1">{file.name}</p>
                        <p className="text-[9px] text-white/40 font-mono">{file.size}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(idx);
                      }}
                      className="text-red-400 hover:text-red-300 font-mono text-[9px] uppercase tracking-widest cursor-pointer p-1"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Surcharge alert warning */}
          {formData.urgency === 'emergency' && (
            <div className="p-4 bg-red-950/10 border border-red-900/40 rounded-none flex items-start gap-3 text-xs text-red-300">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white uppercase tracking-widest font-mono text-[9px]">Emergency Dispatch activated</p>
                <p className="font-light mt-0.5 leading-relaxed text-red-200/80 text-[11px]">
                  Checking this config reserves immediate workspace slot allocation. The duty fabricator will reach out via mobile call within 30 minutes.
                </p>
              </div>
            </div>
          )}

          {/* Submit action button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-400 text-[#0A0A0A] font-mono text-[10px] font-bold tracking-widest uppercase py-4 px-5 rounded-none cursor-pointer shadow transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                <span>Calculating weld load limits...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Transmit Secure Request</span>
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="py-12 px-4 text-center space-y-5 animate-scaleUp">
          <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-none flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#0A0A0A] bg-emerald-400 font-bold px-3 py-1.5 inline-block">
              TRANSMITTED SECURELY
            </span>
            <h4 className="font-serif text-2xl font-normal text-white">
              Weld Order Received
            </h4>
            <p className="text-white/60 text-xs max-w-md mx-auto leading-relaxed font-light">
              Our AWS-certified weld technician has received your specifications. Your file package containing **{files.length} attachment(s)** is assigned to the mobile repair truck queue.
            </p>
          </div>

          <div className="bg-[#0F0F0F] p-5 rounded-none border border-white/10 inline-block text-left text-xs max-w-sm font-mono space-y-2.5">
            <div className="flex justify-between tracking-wider">
              <span className="text-white/40 uppercase text-[9px]">Receipt Reference:</span>
              <span className="text-white font-bold">#WLD-{Math.floor(Math.random() * 90000) + 10000}</span>
            </div>
            <div className="flex justify-between tracking-wider">
              <span className="text-white/40 uppercase text-[9px]">Contact Target:</span>
              <span className="text-white">{formData.name}</span>
            </div>
            <div className="flex justify-between tracking-wider">
              <span className="text-white/40 uppercase text-[9px]">Urgency level:</span>
              <span className={`${formData.urgency === 'emergency' ? 'text-red-400 font-bold' : formData.urgency === 'urgent' ? 'text-amber-500' : 'text-emerald-400'}`}>
                {formData.urgency.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                setFiles([]);
                setFormData({
                  name: '',
                  email: '',
                  phone: '',
                  category: 'residential',
                  projectType: 'proj-gate-repair',
                  material: 'carbon-steel',
                  dimensions: '',
                  urgency: 'routine',
                  description: '',
                  notifyChecked: true
                });
              }}
              className="text-[10px] font-mono uppercase tracking-widest text-white/50 hover:text-white underline cursor-pointer"
            >
              Submit another fabrication ticket
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
