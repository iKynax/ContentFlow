import React, { useState } from "react";
import { motion } from "motion/react";
import { Button } from "../components/ui/Button";
import { Link } from "react-router-dom";
import { INTEGRATIONS_LIST } from "../data/integrations";

function IntegrationCard({
  tool,
  delay,
}: {
  key?: React.Key;
  tool: { name: string; slug: string };
  delay: number;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-bg-elevated/50 border border-border-default p-4 flex flex-col items-center justify-center text-center hover:border-accent-primary/50 transition-colors group h-28"
    >
      {!imgError && (
        <img
          src={`https://cdn.simpleicons.org/${tool.slug}/white`}
          alt={`${tool.name} logo`}
          className="w-8 h-8 mb-3 opacity-60 group-hover:opacity-100 transition-opacity"
          loading="lazy"
          onError={() => setImgError(true)}
        />
      )}
      <span className="font-heading font-medium text-text-primary text-sm tracking-wide">
        {tool.name}
      </span>
    </motion.div>
  );
}

export default function Integrations() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="text-sm font-mono text-accent-primary mb-4 uppercase tracking-widest">
            Platform
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-text-primary leading-[1.1] mb-6">
            We Connect to Your Entire Content Stack
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            60+ native integrations. CMS platforms, social networks, analytics,
            AI models, and data stores — all unified under one pipeline.
          </p>
        </motion.div>

        <div className="space-y-16">
          {INTEGRATIONS_LIST.map((section, idx) => (
            <div key={idx}>
              <h2 className="text-xl font-heading font-medium text-text-primary mb-6 pb-2 border-b border-border-default">
                {section.category}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {section.tools.map((tool, i) => (
                  <IntegrationCard
                    key={tool.slug}
                    tool={tool}
                    delay={i * 0.05}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center bg-bg-elevated/50 border border-border-default p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/20 blur-3xl pointer-events-none animate-float-1" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent-secondary/10 blur-3xl pointer-events-none animate-float-2" />
          <h3 className="text-2xl font-bold text-text-primary mb-4">
            Don't See Your Tool?
          </h3>
          <p className="text-text-secondary mb-8 max-w-lg mx-auto">
            We build custom integrations for any tool with an API. Tell us what
            you need.
          </p>
          <Button as={Link} to="/book">
            Ask About Custom Integrations
          </Button>
        </div>
      </div>
    </div>
  );
}
