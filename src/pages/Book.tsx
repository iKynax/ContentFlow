import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { trackEvent } from '../lib/tracking';

export default function Book() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    goal: ''
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.goal) {
      alert("Please select a goal to continue.");
      return;
    }
    trackEvent('Proceed to Calendar', formData);
    setStep(2);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="text-sm font-mono text-accent-primary mb-4 uppercase tracking-widest">Discovery</div>
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-text-primary leading-[1.1] mb-6">
              Let's Scope Your Content Pipeline
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed mb-12">
              30 minutes. We'll audit your current setup, identify your biggest automation win, and give you a clear scope. No pitch deck, no pressure.
            </p>
            
            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-lg font-bold text-text-primary mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary" /> What to expect
                </h3>
                <ul className="space-y-3 text-text-secondary text-sm ml-4 border-l border-border-default pl-4">
                  <li><span className="text-text-primary font-medium">10 min:</span> Understanding your content operation</li>
                  <li><span className="text-text-primary font-medium">10 min:</span> Identifying your highest-ROI automation</li>
                  <li><span className="text-text-primary font-medium">10 min:</span> Architecture overview + next steps</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-text-primary mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" /> What you'll walk away with
                </h3>
                <p className="text-text-secondary text-sm ml-4 border-l border-border-default pl-4">
                  Clear pipeline recommendation + rough scope
                </p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="bg-bg-elevated/50 border border-border-default p-8 shadow-2xl relative overflow-hidden min-h-[550px] flex flex-col">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-primary/10 blur-3xl pointer-events-none animate-float-1" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-secondary/5 blur-3xl pointer-events-none animate-float-2" />
              
              {/* Step Indicators */}
              <div className="flex items-center gap-4 mb-8 relative z-10 font-mono text-xs uppercase tracking-widest">
                <div className={`transition-colors ${step === 1 ? 'text-accent-primary' : 'text-text-muted'}`}>
                  01. Onboarding
                </div>
                <div className="h-px flex-1 bg-border-default" />
                <div className={`transition-colors ${step === 2 ? 'text-accent-primary' : 'text-text-muted'}`}>
                  02. Schedule
                </div>
              </div>

              <div className="relative flex-1">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.form 
                      key="step1"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.3 }}
                      onSubmit={handleNext}
                      className="space-y-5 relative z-10"
                    >
                      <div className="grid grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label className="text-xs font-mono text-text-secondary uppercase">First Name</label>
                          <input 
                            required
                            type="text" 
                            className="w-full bg-bg-secondary border border-border-default rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-accent-primary transition-colors text-sm"
                            placeholder="John"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-mono text-text-secondary uppercase">Company</label>
                          <input 
                            required
                            type="text" 
                            className="w-full bg-bg-secondary border border-border-default rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-accent-primary transition-colors text-sm"
                            placeholder="Acme Corp"
                            value={formData.company}
                            onChange={(e) => setFormData({...formData, company: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-mono text-text-secondary uppercase">Work Email</label>
                        <input 
                          required
                          type="email" 
                          className="w-full bg-bg-secondary border border-border-default rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-accent-primary transition-colors text-sm"
                          placeholder="john@acme.com"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>

                      <div className="space-y-3">
                        <label className="text-xs font-mono text-text-secondary uppercase">What's your main goal?</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {[
                            { id: 'scale', label: 'Scale content production' },
                            { id: 'quality', label: 'Improve quality & consistency' },
                            { id: 'distribute', label: 'Automate cross-channel distribution' },
                            { id: 'audit', label: 'Need an AI operations audit' }
                          ].map(option => (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => setFormData({...formData, goal: option.id})}
                              className={`text-left px-4 py-3 border rounded-sm transition-all focus:outline-none flex items-start gap-3 ${
                                formData.goal === option.id 
                                  ? 'bg-accent-primary/10 border-accent-primary' 
                                  : 'bg-bg-secondary border-border-default hover:border-accent-primary/50'
                              }`}
                            >
                              <div className={`mt-0.5 w-3 h-3 rounded-none border flex items-center justify-center shrink-0 ${
                                formData.goal === option.id ? 'border-accent-primary' : 'border-border-default'
                              }`}>
                                {formData.goal === option.id && <div className="w-1.5 h-1.5 bg-accent-primary" />}
                              </div>
                              <span className={`text-sm leading-tight ${
                                formData.goal === option.id ? 'text-accent-primary' : 'text-text-secondary'
                              }`}>
                                {option.label}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <button 
                        type="submit"
                        className="w-full mt-4 bg-accent-primary text-black font-semibold font-mono tracking-widest uppercase text-sm py-3 px-6 hover:bg-white transition-all transform active:scale-[0.98]"
                      >
                        Continue to Calendar →
                      </button>
                    </motion.form>
                  )}

                  {step === 2 && (
                    <motion.div 
                      key="step2"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.3 }}
                      className="relative z-10 w-full h-full flex flex-col"
                    >
                      {/* You can replace this src with your actual scheduling link, like Cal.com or Calendly */}
                      <iframe 
                        src={`https://cal.com/justin-ng-dozwxd/30min?name=${encodeURIComponent(formData.name)}&email=${encodeURIComponent(formData.email)}`}
                        className="w-full flex-1 rounded-sm border-0 min-h-[400px] bg-white"
                        title="Schedule Discovery Call"
                      />
                      <button 
                        onClick={() => setStep(1)}
                        className="mt-4 text-xs font-mono text-text-muted hover:text-white transition-colors text-center w-full"
                      >
                        ← Back to form
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
