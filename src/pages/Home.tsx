import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "motion/react";
import { Button } from "../components/ui/Button";
import { SplitText } from "../components/anim/SplitText";
import { ShinyText } from "../components/anim/ShinyText";
import { Magnet } from "../components/anim/Magnet";
import { CountUp } from "../components/anim/CountUp";
import N8nWorkflow from "../components/ui/N8nWorkflow";

// Animations
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.06, duration: 0.5, ease: "easeOut" },
  }),
};

function HeroSection() {
  return (
    <section className="relative min-h-[90vh] pt-32 pb-16 flex items-center overflow-hidden">
      {/* Background Animated Mesh */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 hidden md:block">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-primary/50 mix-blend-screen filter blur-[100px] rounded-full animate-float-1" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-accent-secondary/40 mix-blend-screen filter blur-[100px] rounded-full animate-float-2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full z-10 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 items-center">
        {/* Left Content */}
        <div>
          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1 border border-accent-primary/30 bg-accent-primary/5 mb-8 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse-dot" />
            <ShinyText>
              <span className="text-[10px] font-mono text-accent-primary uppercase tracking-widest">
                v4.0.2 Deployment Active
              </span>
            </ShinyText>
          </motion.div>

          <motion.h1
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-[40px] sm:text-[60px] xl:text-[80px] leading-[0.85] tracking-tighter mb-8 font-extrabold text-white uppercase"
          >
            <SplitText text="CONTENT" delay={0.2} />
            <br />
            <SplitText text="AUTOMATION" delay={0.4} />
            <br />
            <span className="text-border-accent">
              <SplitText text="MADE EASY." delay={0.6} />
            </span>
          </motion.h1>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-lg text-text-muted max-w-lg mb-10 leading-relaxed font-light"
          >
            Cutting edge decentralized operating system built to orchestrate large
            scale content automation with agents at machine speed. Secure. Scalable. Invisible.
          </motion.p>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex items-center gap-6"
          >
            <Magnet padding={50}>
              <Button as={Link} to="/book">
                Let's Talk
              </Button>
            </Magnet>
            <div className="flex flex-col">
              <span className="text-[10px] text-text-muted font-mono uppercase tracking-widest">
                Documentation
              </span>
              <span className="text-sm text-text-secondary font-mono hover:text-accent-primary cursor-pointer transition-colors block border-b border-transparent hover:border-accent-primary/30 pb-0.5">
                read_manual.sh
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Widget */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="relative w-full max-w-[520px] mx-auto md:mx-0 flex flex-col gap-5"
        >
          <div className="bg-bg-elevated/50 border border-border-default p-6 font-mono text-xs overflow-hidden shadow-2xl relative min-h-[300px]">
            <div className="flex gap-1.5 mb-4 border-b border-border-default pb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-border-accent" />
              <div className="w-2.5 h-2.5 rounded-full bg-border-accent" />
              <div className="w-2.5 h-2.5 rounded-full bg-border-accent" />
            </div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: { staggerChildren: 0.1, delayChildren: 0.5 },
                },
              }}
              className="space-y-2 opacity-80 z-10 relative"
            >
              <motion.p variants={fadeUp} className="text-accent-primary">
                $ operator --init --force
              </motion.p>
              <motion.p variants={fadeUp} className="text-text-muted">
                {">"} Scanning neural lattice...
              </motion.p>
              <motion.p variants={fadeUp} className="text-text-muted">
                {">"} Nodes identified: 14,802
              </motion.p>
              <motion.p variants={fadeUp} className="text-text-muted">
                {">"} Establishing P2P secure handshake...
              </motion.p>
              <motion.p variants={fadeUp} className="text-white font-bold">
                [ SUCCESS ] Handshake established.
              </motion.p>
              <motion.p variants={fadeUp} className="text-text-muted">
                {">"} Deploying agent_swarm_01...
              </motion.p>
              <motion.p variants={fadeUp} className="text-text-muted">
                {">"} Allocating GPU clusters...
              </motion.p>
              <motion.div
                variants={fadeUp}
                className="w-full bg-border-default h-1 mt-4 relative"
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "68%" }}
                  transition={{ duration: 1.5, delay: 1.5, ease: "circOut" }}
                  className="bg-accent-secondary h-full"
                />
              </motion.div>
              <motion.div
                variants={fadeUp}
                className="flex justify-between text-[10px] text-text-muted mt-1"
              >
                <span>SYSLOG: OK</span>
                <span>68% ALLOCATED</span>
              </motion.div>
            </motion.div>

            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent-primary/30 blur-3xl animate-float-1" />
            <div className="absolute top-0 left-0 w-32 h-32 bg-accent-secondary/20 blur-3xl animate-float-2" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.7, ease: "easeOut" }}
            style={{ padding: "0 4px" }}
          >
            <N8nWorkflow />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialProofSection() {
  return (
    <section className="relative z-10 border-t border-border-default/50 p-6 grid grid-cols-2 md:grid-cols-4 gap-8 bg-bg-primary/50 backdrop-blur-sm">
      <div className="md:border-r border-border-default/30">
        <p className="text-[10px] text-text-muted font-mono uppercase tracking-widest mb-1">
          Throughput
        </p>
        <p className="text-xl font-bold text-white">
          1.2M{" "}
          <span className="text-sm text-text-muted font-medium">REQ/S</span>
        </p>
      </div>
      <div className="border-r border-border-default/30">
        <p className="text-[10px] text-text-muted font-mono uppercase tracking-widest mb-1">
          Active Agents
        </p>
        <p className="text-xl font-bold text-white">
          48,912{" "}
          <span className="text-sm text-text-muted font-medium">LIVE</span>
        </p>
      </div>
      <div className="md:border-r border-border-default/30">
        <p className="text-[10px] text-text-muted font-mono uppercase tracking-widest mb-1">
          Network Latency
        </p>
        <p className="text-xl font-bold text-accent-primary text-glow">
          12ms{" "}
          <span className="text-sm text-border-accent font-medium font-normal tracking-normal">
            AVG
          </span>
        </p>
      </div>
      <div>
        <p className="text-[10px] text-text-muted font-mono uppercase tracking-widest mb-1">
          Node Status
        </p>
        <div className="flex gap-1 mt-2">
          <div className="h-4 flex-1 bg-accent-secondary/40" />
          <div className="h-4 flex-1 bg-accent-secondary/40" />
          <div className="h-4 flex-1 bg-accent-secondary/20" />
          <div className="h-4 flex-1 bg-accent-secondary/40" />
          <div className="h-4 flex-1 bg-accent-secondary/40" />
          <div className="h-4 flex-1 bg-border-default" />
        </div>
      </div>
    </section>
  );
}

import { MARQUEE_LOGOS_ROW_1, MARQUEE_LOGOS_ROW_2 } from "../data/integrations";

function MarqueeLogo({ logo }: { logo: { name: string; slug: string } }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <span className="font-heading text-xl font-medium text-text-primary uppercase tracking-wider">
        {logo.name}
      </span>
    );
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${logo.slug}/white`}
      alt={logo.name}
      className="h-8 w-auto"
      loading="lazy"
      onError={() => setError(true)}
    />
  );
}

function IntegrationsMarquee() {
  return (
    <section className="py-24 relative overflow-hidden bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h3 className="text-lg font-mono text-text-muted">
          We connect to your entire content stack
        </h3>
      </div>

      <div className="relative flex flex-col gap-6 w-full -mx-4 group pause-on-hover">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg-primary to-transparent z-10 pointer-events-none" />

        <div className="flex w-[200%] animate-marquee items-center gap-12 px-4">
          {[...MARQUEE_LOGOS_ROW_1, ...MARQUEE_LOGOS_ROW_1].map((logo, i) => (
            <div
              key={`${logo.slug}-1-${i}`}
              className="flex-shrink-0 opacity-40 hover:opacity-100 transition-opacity duration-300"
            >
              <MarqueeLogo logo={logo} />
            </div>
          ))}
        </div>

        <div className="flex w-[200%] animate-marquee-reverse items-center gap-12 px-4">
          {[...MARQUEE_LOGOS_ROW_2, ...MARQUEE_LOGOS_ROW_2].map((logo, i) => (
            <div
              key={`${logo.slug}-2-${i}`}
              className="flex-shrink-0 opacity-40 hover:opacity-100 transition-opacity duration-300"
            >
              <MarqueeLogo logo={logo} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <div className="text-sm font-mono text-text-muted mb-4 uppercase tracking-widest">
        {eyebrow}
      </div>
      <h2 className="text-3xl md:text-[48px] font-bold tracking-tight text-text-primary leading-[1.1] mb-6">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-text-secondary max-w-[640px] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}

const systems = [
  {
    badge: "n8n + Claude Code",
    title: "Content Generation Pipelines",
    desc: "Your brief goes in, polished content comes out. AI agents research topics, draft copy, check brand voice, and format for every channel — all without a human in the loop.",
    bullets: [
      "Blog posts, product copy, social captions",
      "Brand voice enforcement via Claude AI agents",
      "Multi-format output: HTML, Markdown, JSON",
      "SEO enrichment with live web research",
    ],
    demo: (
      <div className="bg-[#121212] border border-border-default p-5 font-mono text-sm leading-[1.7]">
        <div className="text-text-muted mb-2">
          {"// AI Agent processing request"}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex"
        >
          <span className="text-accent-secondary mr-2">{">"}</span>
          <span className="text-text-secondary">
            Analyzing brand voice guidelines...
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex"
        >
          <span className="text-accent-secondary mr-2">{">"}</span>
          <span className="text-text-secondary">
            Fetching top 5 ranking articles for "AI workflows"...
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="flex"
        >
          <span className="text-accent-secondary mr-2">{">"}</span>
          <span className="text-text-primary">
            Drafting section 1: Introduction...
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="ml-1 inline-block text-accent-primary"
            >
              █
            </motion.span>
          </span>
        </motion.div>
      </div>
    ),
  },
  {
    badge: "MCP Servers + Claude Code",
    title: "Intelligent Content Processing",
    desc: "Raw content — URLs, documents, transcripts, product feeds — flows through AI processing layers that extract, enrich, classify, and structure it for publishing.",
    bullets: [
      "Scrape, parse, and summarize source material",
      "Auto-tag and categorize at scale",
      "Translate and localize for multiple markets",
      "Image-alt text, meta descriptions, schema markup",
    ],
    demo: (
      <div className="bg-[#121212] border border-border-default p-5 font-mono text-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 blur-3xl animate-float-1 pointer-events-none" />
        <div className="flex justify-between items-center bg-bg-elevated p-2 border border-border-accent mb-4">
          <span className="text-text-secondary">RAW_INPUT.mp4</span>
          <span className="text-text-muted text-xs">240MB</span>
        </div>
        <div className="flex flex-col gap-2 relative">
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "100%" }}
            transition={{ duration: 1.5, ease: "linear" }}
            className="absolute left-4 top-2 w-px bg-accent-primary z-0 shadow-[0_0_8px_rgba(74,222,128,1)]"
          />
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="z-10 bg-bg-elevated/80 border border-border-accent p-2 ml-8 text-xs text-text-secondary relative"
          >
            <div className="absolute left-[-16px] top-1/2 -translate-y-1/2 w-4 h-px bg-border-accent" />
            Extract Transcript
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="z-10 bg-bg-elevated/80 border border-border-accent p-2 ml-8 text-xs text-text-secondary relative"
          >
            <div className="absolute left-[-16px] top-1/2 -translate-y-1/2 w-4 h-px bg-border-accent" />
            Identify Key Quotes
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 }}
            className="z-10 bg-accent-secondary/10 border border-accent-secondary/50 p-2 ml-8 text-xs text-accent-secondary font-medium relative"
          >
            <div className="absolute left-[-16px] top-1/2 -translate-y-1/2 w-4 h-px bg-accent-primary" />
            Generate JSON Structure ✓
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    badge: "n8n Workflows + APIs",
    title: "Automated Multi-Channel Distribution",
    desc: "Content publishes itself. n8n workflows route finalized content to the right platform, in the right format, at the right time — with approval gates when you need them.",
    bullets: [
      "WordPress, Webflow, Shopify, Contentful, Ghost",
      "Instagram, LinkedIn, Twitter/X, TikTok, YouTube",
      "Email via Beehiiv, Mailchimp, ConvertKit",
      "Configurable approval + human-in-the-loop steps",
    ],
    demo: (
      <div className="bg-bg-elevated border border-border-default p-5 flex items-center justify-center min-h-[200px] relative overflow-hidden">
        <div className="absolute inset-0 bg-accent-secondary/5 blur-[100px] animate-float-2 pointer-events-none" />
        <div className="flex items-center gap-4 w-full px-4 relative z-10">
          <div className="p-3 bg-bg-secondary border border-border-accent shrink-0 text-text-secondary text-xs uppercase tracking-widest font-mono">
            Draft
          </div>
          <div className="flex-1 h-px bg-border-accent relative overflow-hidden">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-accent-primary to-transparent opacity-50"
            />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-r border-t border-border-accent rotate-45" />
          </div>
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              boxShadow: [
                "0 0 20px rgba(74,222,128,0.1)",
                "0 0 40px rgba(74,222,128,0.4)",
                "0 0 20px rgba(74,222,128,0.1)",
              ],
            }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="p-3 bg-accent-primary text-black shrink-0 z-10 box-glow text-xs uppercase tracking-widest font-mono font-bold"
          >
            Router
          </motion.div>
          <div className="flex-1 h-px bg-border-accent relative overflow-hidden">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                delay: 0.75,
                ease: "linear",
              }}
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-accent-primary to-transparent opacity-50"
            />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-r border-t border-border-accent rotate-45" />
          </div>
          <div className="flex flex-col gap-2 shrink-0">
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="text-[10px] uppercase font-mono tracking-widest px-2 py-1 bg-bg-secondary border border-border-accent text-text-secondary"
            >
              LinkedIn
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="text-[10px] uppercase font-mono tracking-widest px-2 py-1 bg-bg-secondary border border-border-accent text-text-secondary"
            >
              Webflow
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="text-[10px] uppercase font-mono tracking-widest px-2 py-1 bg-bg-secondary border border-border-accent text-text-secondary"
            >
              Ghost
            </motion.div>
          </div>
        </div>
      </div>
    ),
  },
];

function CoreAutomationsSection() {
  const [activeTab, setActiveTab] = React.useState(0);

  return (
    <section className="py-24 bg-bg-secondary relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="// What We Build"
          title="Five Automation Pillars. Zero Manual Content Work."
          description="Each system is custom-built for your content operation, deployed in your stack, and fully owned by you from day one."
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 mt-16">
          <div className="flex flex-col gap-4">
            {systems.map((sys, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`text-left p-6 border transition-all duration-300 ${activeTab === idx ? "bg-bg-elevated border-accent-primary/50 shadow-[0_4px_20px_rgba(124,92,252,0.1)]" : "bg-transparent border-border-default hover:border-border-accent hover:bg-bg-elevated/50"}`}
              >
                <div className="text-xs font-mono text-accent-primary mb-2 uppercase tracking-wide">
                  {sys.badge}
                </div>
                <div
                  className={`text-xl font-heading font-semibold mb-2 ${activeTab === idx ? "text-text-primary" : "text-text-secondary"}`}
                >
                  {sys.title}
                </div>
              </button>
            ))}
          </div>

          <div className="bg-bg-primary border border-border-default p-8 flex flex-col h-full relative overflow-hidden">
            {/* Simple crossfade on change could be added, but relying on React's re-render is fine for simple SPA */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col h-full"
            >
              <h3 className="text-2xl font-bold text-text-primary mb-4">
                {systems[activeTab].title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-8">
                {systems[activeTab].desc}
              </p>

              <div className="mb-8">{systems[activeTab].demo}</div>

              <ul className="mt-auto space-y-3">
                {systems[activeTab].bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-accent-secondary mt-1">✓</span>
                    <span className="text-text-secondary text-sm">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "Audit & Strategy",
      desc: "We map your current content operation, understand your channels, voice, and goals. We identify the highest-leverage automation opportunities.",
    },
    {
      num: "02",
      title: "Design & Scope",
      desc: "We design the full pipeline architecture — every agent, workflow, and integration — and give you a detailed spec before we write a line of code.",
    },
    {
      num: "03",
      title: "Build in Your Environment",
      desc: "We build directly in your accounts — your n8n instance, your Claude API keys, your CMS. Clean code, documented as we go.",
    },
    {
      num: "04",
      title: "Launch & Own It",
      desc: "Production deployment with monitoring. Full documentation, team training, and 90-day support window. You own every account, every prompt.",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="// How We Work"
          title="From First Call to Full Automation in 4 Weeks"
          description="A clear, predictable process. No scope creep, no surprises. You know exactly what happens at every stage."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 relative">
          <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-px bg-border-default z-0" />
          {steps.map((step, i) => (
            <div
              key={i}
              className="relative z-10 flex flex-col items-start bg-bg-primary pt-2"
            >
              <div className="w-14 h-14 bg-bg-primary border-2 border-border-default flex items-center justify-center font-mono text-xl text-text-primary mb-6">
                {step.num}
              </div>
              <h3 className="text-xl font-heading font-semibold text-text-primary mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button as={Link} to="/book" variant="secondary">
            Start with a free 30-min Discovery Call →
          </Button>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    {
      num: 99.1,
      decimals: 1,
      suffix: "%",
      label: "Pipeline Uptime",
      desc: "Across all client deployments",
    },
    {
      num: 10,
      decimals: 0,
      suffix: "x",
      label: "Content Output",
      desc: "Average increase vs. manual teams",
    },
    {
      num: 4,
      decimals: 0,
      suffix: " wks",
      label: "Avg. Deployment Time",
      desc: "From first call to full automation live",
    },
    {
      num: 48,
      decimals: 0,
      suffix: " hrs",
      label: "Proposal Turnaround",
      desc: "Scoped and priced after discovery",
    },
    {
      num: 30,
      decimals: 0,
      suffix: "+",
      label: "Pipelines Deployed",
      desc: "Across e-commerce, media, and SaaS",
    },
    {
      num: 100,
      decimals: 0,
      suffix: "%",
      label: "Client-Owned",
      desc: "Every workflow, agent, and account",
    },
  ];

  return (
    <section className="py-24 bg-bg-primary border-y border-border-default">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader eyebrow="// Results" title="Built for ROI, Not Demos" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-16 mt-16 p-8 border border-border-default bg-bg-elevated/50">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="flex flex-col relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="font-display font-extrabold text-5xl md:text-6xl text-text-primary mb-4">
                <CountUp
                  to={stat.num}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  delay={0.2}
                  duration={2}
                />
              </div>
              <div className="font-heading font-semibold text-text-primary mb-1 tracking-widest uppercase text-xs font-mono">
                {stat.label}
              </div>
              <div className="text-xs text-text-muted">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechStackSection() {
  const tools = [
    {
      name: "n8n",
      desc: "Self-hosted, fully customizable automation backbone. Every pipeline runs on your instance.",
    },
    {
      name: "Claude Code",
      desc: "Anthropic's most capable model, deployed as autonomous agents with tool use via MCP servers.",
    },
    {
      name: "MCP Servers",
      desc: "Model Context Protocol gives our AI agents real-time access to web search, CMS, analytics, and more.",
    },
    {
      name: "Supabase",
      desc: "Structured storage for content, embeddings, performance data, and audit logs.",
    },
    {
      name: "Vector Embeddings",
      desc: "Brand voice, guidelines, and historical content indexed for consistent, on-brand AI generation.",
    },
    {
      name: "Your Stack",
      desc: "We meet your tools where they are. No migration required — we connect, not replace.",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-accent-primary/5 blur-[100px] pointer-events-none animate-float-1" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-secondary/5 blur-[120px] pointer-events-none animate-float-2" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          eyebrow="// Our Stack"
          title="Cutting-Edge Tools, Purpose-Built Pipelines"
          description="We don't use generic no-code tools. We use best-in-class, production-grade technology that gives you real infrastructure, not fragile automations."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {tools.map((tool, i) => (
            <motion.div
              key={i}
              className="bg-bg-elevated/50 border border-border-default p-6 hover:border-accent-primary/50 transition-colors relative group overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="font-heading font-semibold text-text-primary text-lg mb-3 uppercase tracking-widest relative z-10">
                {tool.name}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed relative z-10">
                {tool.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-accent-primary/5 mix-blend-screen animate-pulse pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-[400px] bg-accent-secondary/10 blur-[120px] pointer-events-none animate-float-1" />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold font-heading text-text-primary mb-6 leading-tight">
          Ready to Automate Your Content Machine?
        </h2>
        <p className="text-lg text-text-secondary mb-10 max-w-2xl mx-auto">
          30 minutes to scope your pipeline. No pitch decks. Just a conversation
          about what you need built.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button as={Link} to="/book">
            Book a Free Discovery Call
          </Button>
          <Button as={Link} to="/pricing" variant="secondary">
            View Pricing →
          </Button>
        </div>
        <p className="text-xs text-text-muted mt-6 uppercase tracking-wider">
          No commitment required. Just a conversation.
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <SocialProofSection />
      <IntegrationsMarquee />
      <CoreAutomationsSection />
      <ProcessSection />
      <StatsSection />
      <TechStackSection />
      <FinalCTASection />
    </div>
  );
}
