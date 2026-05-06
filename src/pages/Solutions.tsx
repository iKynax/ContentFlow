import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const solutions = [
  {
    title: "E-Commerce Brands",
    desc: "Stop agonizing over product descriptions. Turn raw catalog data into SEO-optimized product pages and collection summaries automatically.",
    features: ["Shopify Integration", "Bulk Generation", "SEO Optimization"],
    metrics: "Boost organic traffic without hiring copywriters"
  },
  {
    title: "Publishers & Media",
    desc: "Accelerate your editorial team. We build pipelines that automatically draft, fact-check, and format articles directly into your CMS.",
    features: ["CMS Sync", "Fact Checking", "Auto-formatting"],
    metrics: "Save 40+ hours per week per editor"
  },
  {
    title: "B2B SaaS & Tech",
    desc: "Automatically turn dry release notes into engaging social media posts, blog updates, and technical case studies.",
    features: ["GitHub Integration", "Technical Accuracy", "Repurposing"],
    metrics: "Drive demo calls from targeted SEO"
  },
  {
    title: "Marketing Agencies",
    desc: "Increase your margins. Run complete content pipelines for 10+ clients from a single white-labeled automation dashboard.",
    features: ["White-label Output", "Multi-tenant", "Approval Workflows"],
    metrics: "Scale your roster without scaling headcount"
  },
  {
    title: "The Creator Economy",
    desc: "Maximize sponsorship & ad revenue. Drop a YouTube URL, and we automatically extract 15 TikTok clips, a newsletter, and a blog post.",
    features: ["Transcript parsing", "Format adaptation", "Scheduling"],
    metrics: "1 video = 15 pieces of monetizable content"
  },
  {
    title: "Enterprise SEO",
    desc: "Dominate search rankings securely. We build compliant, brand-safe article generators that leverage Retrieval-Augmented Generation (RAG).",
    features: ["Vector DB Integration", "Brand voice enforcement", "Audit trails"],
    metrics: "Produce 100+ on-brand articles weekly"
  }
];

export default function Solutions() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-20"
        >
          <div className="text-sm font-mono text-accent-primary mb-4 uppercase tracking-widest">Solutions</div>
          <h1 className="text-4xl md:text-6xl font-bold font-heading text-text-primary leading-[1.1] mb-6">
            Every Content Challenge Has a <span className="font-display italic text-accent-secondary">Pipeline Solution</span>
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            Whether you're an e-commerce brand, media company, or agency — we've built the automation for your exact use case.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((sol, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-elevated/50 border border-border-default p-8 flex flex-col card-hover cursor-default relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none animate-float-1" />
              <h3 className="text-xl font-bold font-heading text-text-primary mb-4 uppercase tracking-tighter">{sol.title}</h3>
              <p className="text-text-muted text-sm mb-8 flex-1 leading-relaxed">{sol.desc}</p>
              
              <div className="space-y-4 mb-8">
                {sol.features.map(f => (
                  <div key={f} className="flex items-center gap-2 text-xs font-mono tracking-widest text-text-muted uppercase">
                    <span className="w-1 h-1 bg-accent-primary" />
                    {f}
                  </div>
                ))}
              </div>
              
              <div className="bg-bg-primary py-2 px-4 border border-border-accent text-xs font-mono tracking-widest uppercase text-text-primary mb-6">
                <span className="text-text-muted mr-2">Result:</span> {sol.metrics}
              </div>
              
              <Button as={Link} to="/book" variant="arrow" className="self-start text-[10px]">
                Deploy Pipeline
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
