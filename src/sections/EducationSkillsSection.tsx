import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  Award,
  Cpu,
  Database,
  FileText,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA, type SkillCategoryItem } from '../data/portfolio';
import { GlossyShape3D } from '../components/GlossyShape3D';
import { MagneticButton } from '../components/MagneticButton';

/**
 * Animated numeric readout for CGPA (0.00 -> 7.09) triggered once when visible.
 */
const AnimatedCgpaCounter: React.FC<{ target?: number }> = ({ target = 7.09 }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-display text-3xl sm:text-4xl text-[#4ade80] tabular-nums leading-none">
      {value.toFixed(2)}
    </span>
  );
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
}

/**
 * Interactive dark card with cursor-following radial spotlight glow.
 */
const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  accentColor = 'rgba(255, 79, 163, 0.16)',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className={`group relative overflow-hidden rounded-[28px] border border-white/15 bg-[#070910]/95 transition-colors duration-300 hover:border-white/35 ${className}`}
    >
      {/* Dynamic cursor spotlight layer */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[28px] transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${spot.x}px ${spot.y}px, ${accentColor}, transparent 62%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

const getDomainVisuals = (id: string) => {
  switch (id) {
    case 'cybersecurity':
      return {
        icon: ShieldCheck,
        accentText: 'text-[#ff4fa3]',
        accentBorder: 'border-[#ff4fa3]/45',
        accentBg: 'bg-[#ff4fa3]/15',
        spotColor: 'rgba(255, 79, 163, 0.18)',
        tagLabel: 'OFFENSIVE & DEFENSIVE',
      };
    case 'frontend':
      return {
        icon: Layers,
        accentText: 'text-[#7b5cff]',
        accentBorder: 'border-[#7b5cff]/50',
        accentBg: 'bg-[#7b5cff]/18',
        spotColor: 'rgba(123, 92, 255, 0.2)',
        tagLabel: 'INTERFACES & UI',
      };
    case 'backend-db':
      return {
        icon: Database,
        accentText: 'text-[#ff9a3c]',
        accentBorder: 'border-[#ff9a3c]/45',
        accentBg: 'bg-[#ff9a3c]/15',
        spotColor: 'rgba(255, 154, 60, 0.18)',
        tagLabel: 'APIS & STORAGE',
      };
    case 'ai-tools':
      return {
        icon: Terminal,
        accentText: 'text-[#4ade80]',
        accentBorder: 'border-[#4ade80]/45',
        accentBg: 'bg-[#4ade80]/15',
        spotColor: 'rgba(74, 222, 128, 0.16)',
        tagLabel: 'WORKFLOW & SHIPPING',
      };
    default:
      return {
        icon: Cpu,
        accentText: 'text-[#ff9a3c]',
        accentBorder: 'border-[#7b5cff]/50',
        accentBg: 'bg-[#7b5cff]/15',
        spotColor: 'rgba(123, 92, 255, 0.18)',
        tagLabel: 'SPPU ACADEMIC TRACK',
      };
  }
};

export const EducationSkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const timelineInView = useInView(timelineRef, { once: true, amount: 0.25 });

  const techGroups = PORTFOLIO_DATA.skillCategories.filter(
    (c) => !c.id.startsWith('education-')
  );

  const renderTechnicalBentoCard = (
    group: SkillCategoryItem,
    idx: number,
    spanClass: string
  ) => {
    const visuals = getDomainVisuals(group.id);
    const Icon = visuals.icon;

    return (
      <motion.article
        key={group.id}
        layout
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.45,
          delay: idx * 0.06,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={spanClass}
      >
        <SpotlightCard accentColor={visuals.spotColor} className="h-full">
          <div className="p-6 sm:p-8 h-full flex flex-col justify-between gap-6">
            <div>
              {/* Top row: Icon + Tag + Monospace Index */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 ${visuals.accentBg} ${visuals.accentBorder} ${visuals.accentText}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`block text-[10px] sm:text-[11px] font-mono-num uppercase tracking-[0.18em] ${visuals.accentText}`}
                    >
                      {visuals.tagLabel}
                    </span>
                    <h3 className="mt-0.5 font-display text-base sm:text-xl uppercase text-white tracking-tight leading-snug">
                      {group.category}
                    </h3>
                  </div>
                </div>

                <span className="font-mono-num text-xs px-2.5 py-1 rounded-full border border-white/15 bg-white/[0.03] text-[#eef0f5]/60 shrink-0">
                  /{String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Description */}
              <p className="mt-4 text-sm text-[#eef0f5]/78 leading-relaxed max-w-[58ch]">
                {group.summary}
              </p>
            </div>

            {/* Interactive Skill Matrix Pills */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, sIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.28,
                      delay: 0.1 + sIdx * 0.04,
                    }}
                    whileHover={{ y: -2, scale: 1.04 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/12 hover:border-white/30 text-xs font-mono-num text-[#eef0f5]/90 transition-colors cursor-default select-none"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        group.id === 'cybersecurity'
                          ? 'bg-[#ff4fa3]'
                          : group.id === 'frontend'
                          ? 'bg-[#7b5cff]'
                          : group.id === 'backend-db'
                          ? 'bg-[#ff9a3c]'
                          : 'bg-[#4ade80]'
                      }`}
                      aria-hidden="true"
                    />
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.article>
    );
  };

  return (
    <section
      id="education"
      ref={sectionRef}
      aria-labelledby="education-heading"
      className="scroll-mt-20 relative pt-6 sm:pt-8 pb-24 sm:pb-28 px-5 sm:px-8 max-w-[1380px] mx-auto overflow-x-clip"
    >
      {/* Ambient Radial Aura */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[440px] rounded-full opacity-20 blur-[145px]"
        style={{
          background: 'radial-gradient(circle, #7b5cff 0%, #ff4fa3 45%, #ff9a3c 80%, transparent 90%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle Floating 3D Orbs in Background Corners */}
      <motion.div
        animate={{ y: [-8, 8, -8], rotate: [-4, 4, -4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-4 right-8 w-28 h-28 pointer-events-none opacity-85 z-10"
      >
        <GlossyShape3D variant="star-orb" className="w-full h-full" />
      </motion.div>

      <motion.div
        animate={{ y: [8, -8, 8], rotate: [3, -3, 3] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute bottom-12 left-6 w-28 h-28 pointer-events-none opacity-80 z-10"
      >
        <GlossyShape3D variant="wow-orb" className="w-full h-full" />
      </motion.div>

      {/* Editorial Split Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/15 pb-10"
      >
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-mono-num uppercase tracking-[0.22em] text-[#ff9a3c]">
            <Sparkles className="w-3.5 h-3.5 text-[#ff4fa3]" />
            <span>ACADEMIC TRACK &amp; ENGINEERING STACK</span>
          </p>

          <h2
            id="education-heading"
            className="mt-4 font-display uppercase text-[clamp(2.3rem,5.4vw,4.6rem)] leading-[0.95] tracking-tight select-none"
          >
            <span className="block text-[#eef0f5]">EDUCATION &amp;</span>
            <span className="block hero-title-gradient">TECHNICAL SKILLS</span>
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4 shrink-0">
          <p className="text-xs sm:text-sm text-[#eef0f5]/70 max-w-[38ch] lg:text-right leading-relaxed">
            Computer Science graduate (SPPU) pursuing M.Sc. Data Science while shipping full-stack web &amp; security platforms.
          </p>
          <MagneticButton
            variant="gradient"
            href={PORTFOLIO_DATA.profile.resumePdfUrl}
            external
            ariaLabel="Download Nilesh Thokale Resume PDF"
          >
            <FileText className="w-4 h-4" />
            <span>DOWNLOAD RESUME (PDF)</span>
          </MagneticButton>
        </div>
      </motion.div>

      {/* Interactive Stage: Academic Timeline + Asymmetric Bento Grid */}
      <div className="relative z-20 mt-10 space-y-10">
        {/* PART 1: Connected SPPU Academic Timeline Stage */}
            <div ref={timelineRef} className="relative">
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="inline-flex items-center gap-2 text-xs font-mono-num uppercase tracking-[0.2em] text-[#eef0f5]/60">
                  <GraduationCap className="w-4 h-4 text-[#ff9a3c]" />
                  <span>ACADEMIC PROGRESSION · SPPU</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-2 text-xs font-mono-num text-[#4ade80]">
                  <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
                  Ahilyanagar, Maharashtra
                </span>
              </div>

              {/* Animated horizontal connecting beam behind the 2 degree cards on desktop */}
              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                <div
                  className="hidden md:block pointer-events-none absolute top-11 left-[24%] right-[24%] h-[2px] bg-white/10 overflow-hidden z-0"
                  aria-hidden="true"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={timelineInView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full origin-left bg-gradient-to-r from-[#4ade80] via-[#7b5cff] to-[#ff4fa3]"
                  />
                </div>

                {/* Degree 1: B.C.S. (2023-2026) -> Chronological Left */}
                <motion.article
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10"
                >
                  <SpotlightCard accentColor="rgba(74, 222, 128, 0.16)" className="h-full">
                    <div className="p-6 sm:p-8 flex flex-col justify-between gap-6 h-full">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-num font-bold uppercase tracking-wider bg-[#4ade80]/15 border border-[#4ade80]/40 text-[#4ade80]">
                            <Award className="w-3.5 h-3.5" />
                            <span>2023 – 2026 · COMPLETED</span>
                          </span>
                          <span className="text-xs font-mono-num text-[#eef0f5]/55">
                            GRADE A
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-lg sm:text-2xl uppercase text-white tracking-tight">
                          {PORTFOLIO_DATA.education[1]?.degree}
                        </h3>
                        <p className="mt-1 text-xs font-mono-num uppercase tracking-wider text-[#ff9a3c]">
                          {PORTFOLIO_DATA.education[1]?.institution}
                        </p>

                        <p className="mt-4 text-sm text-[#eef0f5]/80 leading-relaxed">
                          {PORTFOLIO_DATA.education[1]?.highlights[0]}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex items-end justify-between gap-4">
                        <div>
                          <span className="block text-[10px] font-mono-num uppercase tracking-widest text-[#eef0f5]/50">
                            CUMULATIVE GPA
                          </span>
                          <div className="mt-1 flex items-baseline gap-2">
                            <AnimatedCgpaCounter target={7.09} />
                            <span className="text-xs font-mono-num text-[#eef0f5]/60">
                              / 10.0 · First Class Distinction
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-mono-num px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-white">
                          B.C.S.
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>

                {/* Degree 2: M.Sc. Data Science (2026-Present) -> Chronological Right */}
                <motion.article
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10"
                >
                  <SpotlightCard accentColor="rgba(123, 92, 255, 0.22)" className="h-full">
                    <div className="p-6 sm:p-8 flex flex-col justify-between gap-6 h-full">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-num font-bold uppercase tracking-wider bg-[#7b5cff]/20 border border-[#7b5cff]/50 text-[#c4b5fd]">
                            <span className="w-2 h-2 rounded-full bg-[#ff4fa3] animate-pulse" />
                            <span>2026 – PRESENT · PURSUING</span>
                          </span>
                          <span className="text-xs font-mono-num text-[#ff9a3c]">
                            ACTIVE
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-lg sm:text-2xl uppercase text-white tracking-tight">
                          {PORTFOLIO_DATA.education[0]?.degree}
                        </h3>
                        <p className="mt-1 text-xs font-mono-num uppercase tracking-wider text-[#ff9a3c]">
                          {PORTFOLIO_DATA.education[0]?.institution}
                        </p>

                        <p className="mt-4 text-sm text-[#eef0f5]/80 leading-relaxed">
                          {PORTFOLIO_DATA.education[0]?.highlights[0]}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-2">
                          {['Python', 'SQL', 'Statistics', 'AI Workflows'].map((topic) => (
                            <span
                              key={topic}
                              className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-mono-num text-[#eef0f5]/85"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                        <span className="text-xs font-mono-num px-3 py-1 rounded-lg bg-[#7b5cff]/20 border border-[#7b5cff]/40 text-white">
                          M.Sc.
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              </div>
            </div>

            {/* PART 2: Asymmetric 12-Column Technical Arsenal Bento Matrix */}
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="inline-flex items-center gap-2 text-xs font-mono-num uppercase tracking-[0.2em] text-[#eef0f5]/60">
                  <Cpu className="w-4 h-4 text-[#ff4fa3]" />
                  <span>TECHNICAL ARSENAL · INTERACTIVE BENTO</span>
                </span>
                <span className="hidden sm:inline text-xs font-mono-num text-[#eef0f5]/50">
                  Hover cards to inspect
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                {techGroups.map((group, idx) => {
                  // Row 1: 7 + 5 cols; Row 2: 5 + 7 cols
                  const bentoSpan =
                    idx === 0 || idx === 3
                      ? 'lg:col-span-7'
                      : 'lg:col-span-5';
                  return renderTechnicalBentoCard(group, idx, bentoSpan);
                })}
              </div>
            </div>
      </div>
    </section>
  );
};
