import React from 'react';
import { Award } from 'lucide-react';

// 14 certificates on LinkedIn (Dec 2026) — auto-moving marquee of
// mini certificate cards, two rows moving opposite ways.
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
  <div className="relative shrink-0 w-[320px] sm:w-[360px] h-[205px] sm:h-[220px] mx-2.5 rounded-md bg-gradient-to-br from-[#fdfaf2] via-[#f7f0dd] to-[#efe3c8] text-[#1c1a14] shadow-[0_18px_40px_rgba(0,0,0,0.55)] overflow-hidden">
    {/* Double gold frame like a printed certificate */}
    <div className="absolute inset-2 border border-[#b8912f]/70 rounded-[4px] pointer-events-none" />
    <div className="absolute inset-[13px] border border-[#b8912f]/35 rounded-[3px] pointer-events-none" />
    {/* Corner flourishes */}
    <span className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-[#b8912f] pointer-events-none" />
    <span className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-[#b8912f] pointer-events-none" />
    <span className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-[#b8912f] pointer-events-none" />
    <span className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-[#b8912f] pointer-events-none" />

    <div className="relative h-full flex flex-col items-center text-center px-7 py-5">
      <p className="text-[10px] font-mono-num uppercase tracking-[0.28em] text-[#8a6d1f]">
        {issuer}
      </p>
      <p className="mt-1.5 font-display uppercase tracking-[0.18em] text-[13px] text-[#1c1a14]">
        Certificate of Completion
      </p>
      <span className="mt-2 h-px w-24 bg-gradient-to-r from-transparent via-[#b8912f] to-transparent" />

      <p className="mt-3 font-display text-[17px] sm:text-lg leading-snug text-[#14120c] line-clamp-2">
        {name}
      </p>
      <p className="mt-1.5 text-[11px] italic text-[#5c5540]">Awarded to</p>
      <p className="font-display text-sm tracking-wide text-[#1c1a14]">Nilesh Thokale</p>

      <div className="mt-auto w-full flex items-end justify-between">
        <span className="text-[10px] font-mono-num uppercase tracking-widest text-[#8a6d1f]">
          Dec 2026
        </span>
        {/* Gold seal with ribbons */}
        <span className="relative flex flex-col items-center">
          <span className="relative z-10 flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-[#f6d67c] via-[#d4af37] to-[#9a7b24] border-2 border-[#fff3c4] shadow-[0_4px_10px_rgba(154,123,36,0.5)]">
            <Award className="w-5 h-5 text-[#5c4708]" />
          </span>
          <span className="absolute top-8 flex gap-1" aria-hidden="true">
            <span className="block w-2.5 h-5 bg-[#b03a3a] [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)] -rotate-6" />
            <span className="block w-2.5 h-5 bg-[#8f2d2d] [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)] rotate-6" />
          </span>
        </span>
        <span className="text-[10px] font-mono-num uppercase tracking-widest text-[#8a6d1f]">
          Verified
        </span>
      </div>
    </div>
  </div>
);

const MarqueeRow: React.FC<{
  items: Array<{ name: string; issuer: string }>;
  reverse?: boolean;
}> = ({ items, reverse }) => (
  <div className="relative w-full overflow-hidden py-2">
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

      <div className="flex flex-col gap-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <MarqueeRow items={rowOne} />
        <MarqueeRow items={rowTwo} reverse />
      </div>
    </section>
  );
};
