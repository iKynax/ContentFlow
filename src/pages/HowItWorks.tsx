import React from 'react';
import { motion } from 'motion/react';

const phases = [
  {
    phase: "Week 1",
    title: "Discovery & Architecture",
    desc: "We map your current content operation, understand your channels, voice, and goals. Then we design the full pipeline architecture.",
    needs: "Access to current stack, brand guidelines, content examples.",
    deliverables: ["Content stack audit", "Pipeline diagrams", "Agent specs"]
  },
  {
    phase: "Week 2",
    title: "Intelligence Layer Build",
    desc: "We set up Claude AI agents, configure MCP servers, and build the vector database loaded with your brand guidelines.",
    needs: "Feedback on initial prompt outputs and tone.",
    deliverables: ["Configured AI agents", "Vector knowledge base", "Prompt library"]
  },
  {
    phase: "Week 3",
    title: "Workflow Automation",
    desc: "We build the n8n workflows directly in your environment. Connecting the intelligence layer to your CMS, social channels, and data stores.",
    needs: "API keys and platform access.",
    deliverables: ["n8n deployment", "Integration connections", "Error handling logic"]
  },
  {
    phase: "Week 4",
    title: "Testing, Handoff & Launch",
    desc: "End-to-end testing of the pipeline with real content. We train your team on how to manage the system and provide full documentation.",
    needs: "Your team for a 1-hour training session.",
    deliverables: ["Production launch", "Full documentation", "90-day support activated"]
  }
];

export default function HowItWorks() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <div className="text-sm font-mono text-accent-primary mb-4 uppercase tracking-widest">Process</div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-text-primary leading-[1.1] mb-6">
            The ContentFlow AI Build Process
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto">
            From discovery to deployed pipeline in 4 weeks. Here's exactly what happens.
          </p>
        </motion.div>
        
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border-accent before:to-transparent">
          {phases.map((phase, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-3 h-3 border-2 border-accent-secondary bg-bg-primary absolute left-0 md:left-1/2 -translate-x-[5px] md:-translate-x-1/2 shadow-[0_0_10px_rgba(34,197,94,0.4)] z-10">
                 <div className="w-full h-full bg-accent-secondary/50 animate-ping" />
              </div>
              
              <div className="w-[calc(100%-2rem)] md:w-[calc(50%-2rem)] bg-bg-elevated/50 border border-border-default p-6 hover:border-accent-primary/50 transition-colors ml-auto md:ml-0 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none animate-float-1" />
                <div className="text-xs font-mono text-text-muted mb-2 uppercase tracking-wider">{phase.phase}</div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{phase.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">{phase.desc}</p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-mono text-text-muted uppercase tracking-wider mb-2">Needs from you:</h4>
                    <p className="text-sm text-text-primary">{phase.needs}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-text-muted uppercase tracking-wider mb-2">Deliverables:</h4>
                    <ul className="flex flex-wrap gap-2">
                       {phase.deliverables.map(d => (
                         <li key={d} className="text-[10px] uppercase font-mono tracking-widest bg-bg-elevated border border-border-accent px-2 py-1 text-text-secondary">{d}</li>
                       ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
