import React, { useState } from 'react';
import { motion } from 'motion/react';

interface NodeGroupProps {
  x: number;
  y: number;
  width: number;
  height: number;
  bgColor: string;
  label?: string;
  children: React.ReactNode;
}

const NodeGroup = ({ x, y, width, height, bgColor, label, children }: NodeGroupProps) => {
  return (
    <motion.g
      initial="initial"
      whileHover="hover"
      style={{ cursor: 'pointer' }}
    >
      <motion.rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="10"
        fill="#1e2b1e"
        strokeWidth="2.5"
        stroke="url(#metallic-shine)"
        variants={{
          hover: { stroke: 'rgba(255,255,255,0.6)', transition: { duration: 0.2 } },
        }}
      />
      <motion.rect
        x={x + 6}
        y={y + (height - 52) / 2}
        width="52"
        height="52"
        rx="7"
        fill={bgColor}
        opacity={0.25}
        variants={{
          hover: { opacity: 0.55, transition: { duration: 0.2 } },
        }}
      />
      {label && (
        <text
          x={x + 64}
          y={y + height / 2 + 5}
          fill="rgba(255,255,255,0.9)"
          fontSize="14"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="600"
        >
          {label}
        </text>
      )}
      {children}
    </motion.g>
  );
};

const SubNode = ({ cx, cy, children }: { cx: number; cy: number; children: React.ReactNode }) => {
  return (
    <motion.g
      whileHover="hover"
      style={{ cursor: 'pointer' }}
    >
      <circle cx={cx} cy={cy} r="28" fill="#1e2b1e" stroke="url(#metallic-shine)" strokeWidth="2.5" />
      {children}
    </motion.g>
  );
};

function TrailParticles({ pathId, delay }: { pathId: string; delay: number }) {
  return (
    <g>
      <circle r="13" fill="rgba(0, 212, 170, 0.3)" filter="url(#glow-particle)" opacity="0">
        <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.22;0.44;0.45;1" dur="4s" begin={`${delay}s`} repeatCount="indefinite" />
      </circle>
      <circle r="7" fill="rgba(0, 212, 170, 0.9)" opacity="0">
        <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.22;0.44;0.45;1" dur="4s" begin={`${delay}s`} repeatCount="indefinite" />
      </circle>
      <circle r="3.2" fill="rgba(210, 255, 245, 1)" opacity="0">
        <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.22;0.44;0.45;1" dur="4s" begin={`${delay}s`} repeatCount="indefinite" />
      </circle>
      <animateMotion dur="4s" begin={`${delay}s`} repeatCount="indefinite" calcMode="spline" keyTimes="0;0.22;1" keyPoints="0;1;1" keySplines="0.4 0 0.6 1; 0 0 1 1">
        <mpath href={`#${pathId}`} />
      </animateMotion>
    </g>
  );
}

export default function N8nWorkflow() {
  return (
    <div style={{ width: '100%' }}>
      <svg
        viewBox="20 -20 740 380"
        style={{ width: '120%', marginLeft: '-10%', height: 'auto', display: 'block', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="metallic-shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="25%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="75%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.25)" />
          </linearGradient>
          <filter id="glow-particle" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* AI Agent Sub-node dashed lines */}
        <g stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="4,4">
          <line x1="218" y1="204" x2="218" y2="236" />
          <line x1="274" y1="204" x2="274" y2="236" />
          <line x1="330" y1="204" x2="330" y2="236" />
        </g>

        {/* Connectors */}
        <path id="path-webhook-agent" d="M130 168 L200 168" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2.5" />
        <path id="path-agent-code" d="M348 168 L438 168" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2.5" />
        <path id="path-code-yt" d="M502 168 C590 168 600 64 650 64" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2.5" />
        <path id="path-code-slack" d="M502 168 L650 168" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2.5" />
        <path id="path-code-airtable" d="M502 168 C590 168 600 272 650 272" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2.5" />

        {/* SUB-NODES */}
        <SubNode cx={218} cy={264}>
          <g transform="translate(218, 264) scale(1.666) translate(-12, -12)">
            <path d="M22.282 9.821a6 6 0 0 0-.516-4.91 6.05 6.05 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a6 6 0 0 0-3.998 2.9 6.05 6.05 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.05 6.05 0 0 0 6.515 2.9A6 6 0 0 0 13.26 24a6.06 6.06 0 0 0 5.772-4.206 6 6 0 0 0 3.997-2.9 6.06 6.06 0 0 0-.747-7.073M13.26 22.43a4.48 4.48 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.8.8 0 0 0 .392-.681v-6.737l2.02 1.168a.07.07 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494M3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.77.77 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646M2.34 7.896a4.5 4.5 0 0 1 2.366-1.973V11.6a.77.77 0 0 0 .388.677l5.815 3.354-2.02 1.168a.08.08 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855-5.833-3.387L15.119 7.2a.08.08 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667m2.01-3.023-.141-.085-4.774-2.782a.78.78 0 0 0-.785 0L9.409 9.23V6.897a.07.07 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.8.8 0 0 0-.393.681zm1.097-2.365 2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z" fill="rgba(255,255,255,0.95)" />
          </g>
        </SubNode>

        <SubNode cx={274} cy={264}>
          <g transform="translate(274, 264) scale(1.538) translate(-13, -13)">
            <path fill="rgba(255,255,255,0.95)" d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
            <path fill="rgba(255,255,255,0.95)" d="M21 16C21 18.761 18.761 21 16 21C18.761 21 21 23.239 21 26C21 23.239 23.239 21 26 21C23.239 21 21 18.761 21 16Z" />
          </g>
        </SubNode>

        <SubNode cx={330} cy={264}>
          <g transform="translate(330, 264) scale(1.428) translate(-14, -14)">
            <path fill="rgba(255,255,255,0.95)" d="M12.924 12.871l2.585-4.478 3.535 6.124h2.585L15.51 3.914h-2.585l-7.796 13.5h7.795Zm10.05 1.646l-4.88-8.452h-2.583l-4.88 8.452h2.583l3.589-6.216 3.588 6.216h2.583Z" />
          </g>
        </SubNode>

        {/* Webhook Node */}
        <NodeGroup x={66} y={136} width={64} height={64} bgColor="#ff6d3b">
          <g transform="translate(98, 168) scale(1.333)">
            <path d="M-9 5.196 L0 -10.392 L9 5.196 Z" fill="none" stroke="#ff6d3b" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="0" cy="-10.392" r="6" fill="#ff6d3b" />
            <circle cx="-9" cy="5.196" r="6" fill="#ff6d3b" />
            <circle cx="9" cy="5.196" r="6" fill="#ff6d3b" />
          </g>
        </NodeGroup>

        {/* AI Agent Node */}
        <NodeGroup x={200} y={132} width={148} height={72} bgColor="#9D7AFF" label="AI Agent">
          <g transform="translate(232, 168) scale(1.3)">
            <rect x="-11" y="-8" width="22" height="16" rx="4" fill="none" stroke="rgba(255,255,255,0.95)" strokeWidth="2" />
            <circle cx="-4.5" cy="-2" r="2" fill="rgba(255,255,255,0.95)" />
            <circle cx="4.5" cy="-2" r="2" fill="rgba(255,255,255,0.95)" />
            <line x1="-4.5" y1="3" x2="4.5" y2="3" stroke="rgba(255,255,255,0.95)" strokeWidth="2" strokeLinecap="round" />
            <line x1="0" y1="-8" x2="0" y2="-12" stroke="rgba(255,255,255,0.95)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="0" cy="-14" r="2" fill="rgba(255,255,255,0.95)" />
          </g>
        </NodeGroup>

        {/* Code Node */}
        <NodeGroup x={438} y={136} width={64} height={64} bgColor="#F0A500">
          <g transform="translate(470, 168)">
            <text textAnchor="middle" y="9" fontSize="26" fontFamily="'JetBrains Mono',monospace" fontWeight="900" fill="rgba(255,255,255,0.95)" letterSpacing="-1">
              {'{ }'}
            </text>
          </g>
        </NodeGroup>

        {/* YouTube Node */}
        <NodeGroup x={650} y={32} width={64} height={64} bgColor="#FF0000">
          <g transform="translate(682, 64)">
            <rect x="-22" y="-16" width="44" height="32" rx="8" fill="#FF0000" />
            <polygon points="-4,-9 -4,9 12,0" fill="white" />
          </g>
        </NodeGroup>

        {/* Slack Node */}
        <NodeGroup x={650} y={136} width={64} height={64} bgColor="#ffffff">
          <g transform="translate(682, 168) scale(0.346) translate(-63.5, -63.5)">
            <path d="M27.2 80c0 7.3-5.9 13.2-13.2 13.2C6.7 93.2.8 87.3.8 80c0-7.3 5.9-13.2 13.2-13.2h13.2V80zm6.6 0c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V80z" fill="#E01E5A"/>
            <path d="M47 27c-7.3 0-13.2-5.9-13.2-13.2C33.8 6.5 39.7.6 47 .6c7.3 0 13.2 5.9 13.2 13.2V27H47zm0 6.7c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H13.9C6.6 60.1.7 54.2.7 46.9c0-7.3 5.9-13.2 13.2-13.2H47z" fill="#36C5F0"/>
            <path d="M99.9 46.9c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H99.9V46.9zm-6.6 0c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V13.8C66.9 6.5 72.8.6 80.1.6c7.3 0 13.2 5.9 13.2 13.2v33.1z" fill="#2EB67D"/>
            <path d="M80.1 99.8c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V99.8h13.2zm0-6.6c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33.1c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H80.1z" fill="#ECB22E"/>
          </g>
        </NodeGroup>

        {/* Airtable Node */}
        <NodeGroup x={650} y={240} width={64} height={64} bgColor="#FCB400">
          <g transform="translate(682, 272) scale(0.086) translate(-256, -234.2)">
            <path d="m228.6 47.2-190.9 79c-10.6 4.4-10.5 19.5.2 23.7l191.7 76c16.8 6.7 35.6 6.7 52.4 0l191.7-76c10.7-4.2 10.8-19.3.2-23.7L283 47.2c-17.4-7.2-37-7.2-54.4 0" fill="#fcb400"/>
            <path d="M272.8 267.5v189.9c0 9 9.1 15.2 17.5 11.9l213.6-82.9c4.9-1.9 8.1-6.6 8.1-11.9V184.6c0-9-9.1-15.2-17.5-11.9l-213.6 82.9c-4.9 1.9-8.1 6.6-8.1 11.9" fill="#18bfff"/>
            <path d="m222.9 277.3-63.4 30.6-6.4 3.1-133.8 64.1C10.8 379.2 0 373 0 363.6V185.4c0-3.4 1.7-6.4 4.1-8.6 1-1 2.1-1.8 3.2-2.4 3.2-1.9 7.8-2.4 11.6-.9l202.9 80.4c10.4 4.1 11.2 18.5 1.1 23.4" fill="#f82b60"/>
            <path d="m222.9 277.3-63.4 30.6L4.1 176.8c1-1 2.1-1.8 3.2-2.4 3.2-1.9 7.8-2.4 11.6-.9l202.9 80.4c10.4 4.1 11.2 18.5 1.1 23.4" opacity="0.29"/>
          </g>
        </NodeGroup>

        {/* PARTICLES */}
        <TrailParticles pathId="path-webhook-agent" delay={0} />
        <TrailParticles pathId="path-agent-code" delay={0.65} />
        <TrailParticles pathId="path-code-yt" delay={1.3} />
        <TrailParticles pathId="path-code-slack" delay={1.5} />
        <TrailParticles pathId="path-code-airtable" delay={1.7} />
      </svg>
    </div>
  );
}

