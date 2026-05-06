import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const pricing = [
  {
    tier: "Pipeline Sprint",
    price: "Custom Scope",
    desc: "One focused automation built, tested, and deployed. Best for teams that want to prove ROI on a single time-consuming workflow before scaling up.",
    deliverables: [
      "Process mapping & discovery",
      "Single n8n/LLM pipeline built",
      "Integration with up to 5 tools",
      "System documentation",
      "30-day monitoring & support"
    ],
    cta: "Get a Quote",
    popular: false
  },
  {
    tier: "Full Automation Build",
    price: "Custom Scope",
    desc: "The complete content engine. Multi-pipeline architecture automating generation, human-editing, cross-platform distribution, and analytics.",
    deliverables: [
      "Everything in Sprint, plus:",
      "Multi-pipeline RAG architecture",
      "Custom vector knowledge base",
      "Team training & hand-off",
      "90-day support window",
      "Dedicated LLM prompt engineering"
    ],
    cta: "Book a Discovery Call",
    popular: true
  },
  {
    tier: "Ongoing Partnership",
    price: "Starting at $4,000/mo",
    desc: "Continuous builds, pipeline optimization, and dedicated access. We operate as your embedded AI engineering and automation partner.",
    deliverables: [
      "Everything in Full Build, plus:",
      "Monthly pipeline upgrades",
      "Priority response SLA",
      "Dedicated account manager",
      "Monthly strategic reviews",
      "Cloud & API usage included"
    ],
    cta: "Contact Us",
    popular: false
  }
];

export default function Pricing() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="text-sm font-mono text-accent-primary mb-4 uppercase tracking-widest">Pricing</div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-text-primary leading-[1.1] mb-6">
            Straightforward Pricing. No Surprises.
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            We scope every project individually. Here's how our engagements work.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricing.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`bg-bg-elevated/50 border p-8 flex flex-col relative ${
                plan.popular 
                  ? 'border-accent-primary box-glow' 
                  : 'border-border-default hover:border-accent-primary/50'
              }`}
            >
              {plan.popular && (
                <>
                  <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-sm">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/20 blur-3xl animate-float-1" />
                  </div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-accent-primary text-black text-[10px] font-bold uppercase tracking-widest border border-accent-primary z-10">
                    Most Popular
                  </div>
                </>
              )}
              
              <h3 className="text-2xl font-bold text-text-primary mb-2">{plan.tier}</h3>
              <div className="font-mono text-lg text-accent-secondary mb-4">{plan.price}</div>
              <p className="text-text-secondary text-sm leading-relaxed mb-8 min-h-[60px]">{plan.desc}</p>
              
              <div className="flex-1">
                <div className="text-xs font-mono text-text-muted uppercase tracking-wider mb-4">Includes:</div>
                <ul className="space-y-3 mb-8">
                  {plan.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-text-primary">
                      <span className="text-accent-primary mt-0.5">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <Button 
                as={Link} 
                to="/book" 
                variant={plan.popular ? 'primary' : 'secondary'} 
                className="w-full"
                onClick={() => {
                  import('../lib/tracking').then(({ trackEvent }) => {
                    trackEvent('Clicked Pricing CTA', { tier: plan.tier });
                  });
                }}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
