"use client";

import type { SVGProps } from "react";
import { motion } from "framer-motion";

export const HeroIllustration = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g className="group">
      <rect width="500" height="400" rx="20" fill="none" />
      <motion.circle cx="100" cy="100" r="30" fill="hsl(var(--primary-glow) / 0.1)" />
      <motion.rect x="400" y="250" width="60" height="60" rx="10" fill="hsl(var(--secondary-glow) / 0.1)" />
      <g transform="translate(100 100)">
        <rect x="0" y="0" width="300" height="200" rx="10" fill="hsl(var(--glass-panels))" stroke="hsl(var(--primary-glow) / 0.2)" strokeWidth="1" />
        <rect x="10" y="10" width="280" height="150" fill="hsl(var(--background))" />
        <line x1="15" y1="20" x2="100" y2="20" stroke="hsl(var(--primary-glow))" strokeWidth="4" strokeLinecap="round" />
        <line x1="15" y1="30" x2="150" y2="30" stroke="hsl(var(--text-primary) / 0.3)" strokeWidth="4" strokeLinecap="round" />
        <line x1="15" y1="40" x2="120" y2="40" stroke="hsl(var(--text-primary) / 0.3)" strokeWidth="4" strokeLinecap="round" />
        <rect x="10" y="170" width="280" height="20" rx="5" fill="hsl(var(--text-primary) / 0.2)" />
      </g>
      <g transform="translate(180 50)">
        <path d="M 0 5 C 5 0, 15 0, 20 5 L 20 20 L 0 20 Z" fill="hsl(var(--accent))" />
        <circle cx="10" cy="30" r="10" fill="hsl(var(--accent))" />
        <rect x="5" y="40" width="10" height="30" fill="hsl(var(--accent))" />
        <rect x="-5" y="50" width="30" height="10" fill="hsl(var(--accent))" />
      </g>
    </g>
  </svg>
);

export const FarmIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12 22V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <motion.path initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.2 }} d="M12 10C12 10 14 8 17 8C20 8 22 10 22 13C22 16 20 18 17 18C14 18 12 16 12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <motion.path initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.4 }} d="M12 10C12 10 10 8 7 8C4 8 2 10 2 13C2 16 4 18 7 18C10 18 12 16 12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const BikeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <motion.g animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: 'linear'}}>
      <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="M12 2V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 19V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 12L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M5 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M18.36 5.64L16.24 7.76" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M7.76 16.24L5.64 18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M18.36 18.36L16.24 16.24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M7.76 7.76L5.64 5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </motion.g>
  </svg>
);

export const ElectricalIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <motion.g initial={{ opacity: 0.5 }} animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M9 18V21H15V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 18V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 13C14.7614 13 17 10.7614 17 8C17 5.23858 14.7614 3 12 3C9.23858 3 7 5.23858 7 8C7 10.7614 9.23858 13 12 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </motion.g>
  </svg>
);

export const WoodIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="2" y="16" width="20" height="6" rx="1" stroke="currentColor" strokeWidth="2" />
    <motion.g initial={{ y: 4 }} animate={{ y: [4, 0, 4] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M2 14L4 10L6 14L8 10L10 14L12 10L14 14L16 10L18 14L20 10L22 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17 3H7C5.89543 3 5 3.89543 5 5V8H19V5C19 3.89543 18.1046 3 17 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </motion.g>
  </svg>
);

export const PlumbingIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
     <motion.path 
      d="M12 22C12 22 20 16 20 10C20 5 16.4183 2 12 2C7.58172 2 4 5 4 10C4 16 12 22 12 22Z" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    />
    <motion.circle 
      cx="12" cy="10" r="1.5" fill="currentColor"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 0], scale: 1, y: 12 }}
      transition={{ duration: 2, repeat: Infinity, delay: 1, ease: 'easeOut' }}
    />
  </svg>
);
