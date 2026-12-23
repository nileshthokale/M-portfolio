import React from 'react';
import { Award } from 'lucide-react';

// 14 certificates on LinkedIn (Dec 2026) — auto-moving marquee, two rows.
const CERTIFICATES: Array<{ name: string; issuer: string }> = [
  { name: 'Data Analytics Virtual Experience', issuer: 'Deloitte · Forage' },
  { name: 'Cybersecurity Virtual Experience', issuer: 'Mastercard · Forage' },
  { name: 'Data Visualisation Virtual Experience', issuer: 'Tata · Forage' },
  { name: 'Data Science Job Simulation', issuer: 'British Airways · Forage' },
  { name: 'Software Engineering Job Simulation', issuer: 'Commonwealth Bank · Forage' },
  { name: 'Introduction to Generative AI', issuer: 'Google Cloud' },
  { name: 'Introduction to Large Language Models', issuer: 'Google Cloud' },
  { name: 'Responsible AI: Applying AI Principles', issuer: 'Google Cloud' },
  { name: 'Prompt Design in Agent Platform', issuer: 'Google Cloud' },
  { name: 'AI Fundamentals: Foundations for Understanding AI', issuer: 'IBM SkillsBuild' },
  { name: 'Data Fundamentals', issuer: 'IBM SkillsBuild' },
  { name: 'Generative AI: From Prompts to Partnership', issuer: 'LinkedIn Learning' },
  { name: 'The GenAI Prompt Playbook', issuer: 'LinkedIn Learning' },
  { name: 'Everyday AI Concepts', issuer: 'LinkedIn Learning' },
];

const CertCard: React.FC<{ name: string; issuer: string }> = ({ name, issuer }) => (
  <div className="flex items-center gap-3.5 shrink-0 rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-4 mx-2.5">
    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#7b5cff]/30 via-[#ff4fa3]/25 to-[#ff9a3c]/30 border border-white/15 shrink-0">
      <Award className="w-5 h-5 text-[#ff9a3c]" />
    </span>
    <span className="min-w-0">
      <span className="block font-display text-sm sm:text-base tracking-wide whitespace-nowrap text-[#eef0f5]">
        {name}
      </span>
      <span className="block text-[11px] sm:text-xs font-mono-num uppercase tracking-wider whitespace-nowrap text-[#eef0f5]/55 mt-0.5">
        {issuer} · Dec 2026
      </span>
    </span>
  </div>
);

const MarqueeRow: React.FC<{
  items: Array<{ name: string; issuer: string }>;
  reverse?: boolean;
}> = ({ items, reverse }) => (
  <div className="relative w-full overflow-hidden">
    <div className={reverse ? 'animate-marquee-certs-reverse' : 'animate-marquee-certs'}>
      {[...items, ...items].map((cert, i) => (
        <CertCard key={`${cert.name}-${i}`} name={cert.name} issuer={cert.issuer} />
      ))}
    </div>
  </div>
);

export const CertificatesMarquee: React.FC = () => {
  const rowOne = CERTIFICATES.slice(0, 7);
  const rowTwo = CERTIFICATES.slice(7);

  return (
    <section
      aria-label="Certificates"
      className="bg-[#000000] text-[#eef0f5] py-14 sm:py-20 relative z-20 overflow-hidden"
    >
      <div className="text-center mb-8 sm:mb-10 px-4">
        <p className="text-xs font-mono-num uppercase tracking-[0.24em] text-[#ff9a3c]">
          14 CERTIFICATES · LINKEDIN VERIFIED
        </p>
        <h2 className="mt-3 font-display uppercase text-[clamp(2.2rem,6vw,4.5rem)] tracking-tight leading-[0.95]">
          CERTIFICATES
        </h2>
      </div>

      <div className="flex flex-col gap-5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <MarqueeRow items={rowOne} />
        <MarqueeRow items={rowTwo} reverse />
      </div>
    </section>
  );
};
