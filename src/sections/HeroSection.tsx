import React, { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { HeroStudioCanvas } from '../components/HeroStudioCanvas';

const renderCharSpans = (text: string, extraClass = '') => {
  return text.split('').map((char, index) => (
    <span
      key={index}
      className={`agent-char ${char === ' ' ? 'agent-space' : ''} ${extraClass}`.trim()}
    >
      {char}
    </span>
  ));
};

const METADATA_TEXT = `${PORTFOLIO_DATA.profile.location} · B.C.S. (CGPA 7.09) · M.Sc. Data Science (SPPU)`;
const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·/';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const titleWrapRef = useRef<HTMLDivElement | null>(null);
  const bottomRowRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLAnchorElement | null>(null);
  const metadataRef = useRef<HTMLParagraphElement | null>(null);
  const pointerNdcRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Subtle GPU-accelerated scroll parallax on hero text blocks
  useEffect(() => {
    const motionMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionMq?.matches) return;

    let ticking = false;
    let rafId = 0;

    const updateParallax = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const vh = window.innerHeight || 900;

      if (scrollY <= vh * 1.2) {
        if (titleWrapRef.current) {
          titleWrapRef.current.style.transform = `translate3d(0, ${(scrollY * 0.12).toFixed(1)}px, 0)`;
        }
        if (bottomRowRef.current) {
          bottomRowRef.current.style.transform = `translate3d(0, ${(scrollY * 0.06).toFixed(1)}px, 0)`;
        }
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateParallax();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Subtle terminal text-decode animation on the JetBrains Mono metadata line
  useEffect(() => {
    const el = metadataRef.current;
    if (!el) return;

    const motionMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionMq?.matches) return;

    let rafId = 0;
    let observer: MutationObserver | null = null;
    let started = false;

    const runDecode = () => {
      if (started) return;
      started = true;
      const spans = Array.from(el.querySelectorAll('.agent-char')) as HTMLElement[];
      const targetChars = METADATA_TEXT.split('');
      if (spans.length !== targetChars.length) return;

      const start = performance.now();
      const duration = 850;

      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const resolvedCount = Math.floor(p * targetChars.length);

        for (let i = 0; i < targetChars.length; i++) {
          const original = targetChars[i];
          if (i < resolvedCount || original === ' ' || original === '·') {
            if (spans[i].textContent !== original) {
              spans[i].textContent = original;
            }
          } else if (i < resolvedCount + 8) {
            spans[i].textContent =
              SCRAMBLE_GLYPHS[(i * 7 + Math.floor(now / 45)) % SCRAMBLE_GLYPHS.length];
          }
        }

        if (p < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          targetChars.forEach((ch, idx) => {
            spans[idx].textContent = ch;
          });
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const isSwarmActive = document.documentElement.classList.contains('agent-swarm-active');
    if (!isSwarmActive || el.getAttribute('data-agent-active') === 'true') {
      const delayTimer = window.setTimeout(runDecode, 220);
      return () => {
        clearTimeout(delayTimer);
        cancelAnimationFrame(rafId);
      };
    }

    // If AgentSwarm is building desktop hero first, decode once AgentSwarm activates this target
    observer = new MutationObserver(() => {
      if (el.getAttribute('data-agent-active') === 'true') {
        observer?.disconnect();
        runDecode();
      }
    });
    observer.observe(el, { attributes: true, attributeFilter: ['data-agent-active'] });

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Cursor spotlight & 3D parallax NDC update
  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const rect = sec.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    pointerNdcRef.current = {
      x: (x / Math.max(1, rect.width)) * 2 - 1,
      y: -((y / Math.max(1, rect.height)) * 2 - 1),
    };

    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(620px circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, rgba(255, 255, 255, 0.04), transparent 72%)`;
      spotlightRef.current.style.opacity = '1';
    }
  };

  const handleHeroPointerLeave = () => {
    pointerNdcRef.current = { x: 0, y: 0 };
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0';
    }
  };

  // Subtle magnetic pull on CONTACT ME button
  const handleCtaMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = ctaRef.current;
    if (!btn) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    const clampedX = Math.max(-6, Math.min(6, dx));
    const clampedY = Math.max(-5, Math.min(5, dy));
    btn.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
  };

  const handleCtaLeave = () => {
    if (ctaRef.current) {
      ctaRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative min-h-[calc(100vh-72px)] w-full bg-[#09090B] text-[#FAFAFA] flex flex-col justify-between overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* 1. Minimal Studio Subtle Radial Dot Grid */}
      <div
        className="pointer-events-none absolute inset-0 hero-dot-grid z-0"
        aria-hidden="true"
      />

      {/* 2. Low-Opacity Studio Cursor Spotlight */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* 3. Interactive Monochrome Three.js Data Wave Background */}
      <HeroStudioCanvas pointerNdcRef={pointerNdcRef} />

      {/* 4. Main Studio Editorial Content Layer (pointer-events-none wrapper lets canvas drag freely) */}
      <div className="pointer-events-none relative z-20 w-full max-w-[1380px] mx-auto flex-1 flex flex-col justify-between px-4 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-24 pb-6">
        {/* Top Row (Desktop: Full-Width Centered Single-Line Banner; Mobile: Left-Aligned 2-Line Stack) */}
        <div ref={titleWrapRef} className="w-full text-left md:text-center will-change-transform">
          <h1
            id="hero-heading"
            aria-label="HI, I'M NILESH"
            className="pointer-events-auto inline-block w-full font-studio-sans font-extrabold uppercase text-[clamp(2.85rem,13.5vw,4.5rem)] md:text-[clamp(3.5rem,8vw,7.4rem)] tracking-[-0.03em] leading-[0.94] md:whitespace-nowrap select-none"
          >
            <span className="hero-word-mask studio-clip-reveal mr-3 md:mr-6" aria-hidden="true">
              <span
                className="hero-word-inner agent-word text-[#71717A]"
                data-word-idx="0"
              >
                <span className="agent-char">H</span>
                <span className="agent-char">I</span>
                <span className="agent-char">,</span>
              </span>
            </span>{' '}
            <span
              className="hero-word-mask studio-clip-reveal md:mr-7"
              style={{ animationDelay: '60ms' }}
              aria-hidden="true"
            >
              <span
                className="hero-word-inner agent-word text-[#71717A]"
                data-word-idx="1"
              >
                <span className="agent-char">I</span>
                <span className="agent-char">&apos;</span>
                <span className="agent-char">M</span>
              </span>
            </span>
            <br className="block md:hidden" />{' '}
            <span
              className="hero-word-mask studio-clip-reveal"
              style={{ animationDelay: '130ms' }}
              aria-hidden="true"
            >
              <span
                className="hero-word-inner agent-word text-[#FAFAFA]"
                data-word-idx="2"
              >
                <span className="agent-char">N</span>
                <span className="agent-char">I</span>
                <span className="agent-char">L</span>
                <span className="agent-char">E</span>
                <span className="agent-char">S</span>
                <span className="agent-char">H</span>
              </span>
            </span>
          </h1>
        </div>

        {/* Center / Lower Editorial Block: Bio + Metadata + Primary CTA */}
        <div
          ref={bottomRowRef}
          className="my-auto pt-8 sm:pt-10 pb-4 max-w-xl space-y-6 will-change-transform"
        >
            {/* Sentence-Case Inter Bio */}
            <p
              data-swarm-target="hero-subtitle"
              style={{ animationDelay: '190ms' }}
              className="pointer-events-auto studio-clip-reveal font-studio-body text-[16px] sm:text-[18px] font-normal leading-[1.6] text-[#A1A1AA] max-w-[52ch]"
            >
              {renderCharSpans('Computer Science graduate (B.C.S.) pursuing ')}
              <strong className="font-semibold text-[#FAFAFA]">
                {renderCharSpans('M.Sc. in Data Science')}
              </strong>
              {renderCharSpans(
                ' — passionate about crafting bold web apps, AI solutions & '
              )}
              <strong className="font-semibold text-[#FAFAFA]">
                {renderCharSpans('gokalifree.in')}
              </strong>
              {renderCharSpans('.')}
            </p>

            {/* JetBrains Mono Metadata Line with Terminal Decode */}
            <p
              ref={metadataRef}
              data-swarm-target="hero-location"
              className="pointer-events-auto font-['JetBrains_Mono',monospace] text-xs sm:text-[13px] uppercase tracking-[0.08em] text-[#A1A1AA] border-l border-[#27272A] pl-3.5"
            >
              {renderCharSpans(METADATA_TEXT)}
            </p>

          {/* Primary CTA: Solid #FAFAFA with #09090B text + Magnetic Pull + Sheen */}
          <div className="pt-1">
            <div
              data-swarm-target="hero-button"
              className="pointer-events-auto inline-block"
            >
              <a
                ref={ctaRef}
                href="#contact"
                onMouseMove={handleCtaMove}
                onMouseLeave={handleCtaLeave}
                className="hero-studio-cta inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full font-['JetBrains_Mono',monospace] text-xs font-semibold uppercase tracking-[0.16em] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAFAFA] touch-manipulation cursor-pointer"
              >
                CONTACT ME
              </a>
            </div>
          </div>
        </div>

        {/* 5. Bottom Footer Strip */}
        <div className="pointer-events-auto mt-10 flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t border-[#27272A] font-['JetBrains_Mono',monospace] text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
          <span
            data-swarm-target="hero-bottom"
            className="text-center sm:text-left"
          >
            {renderCharSpans('GOKALIFREE.IN · CYBERSECURITY & WEB ENGINEERING')}
          </span>
          <a
            href="#about"
            data-swarm-target="hero-explore"
            className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-lg text-[#A1A1AA] hover:text-[#FAFAFA] active:bg-[#18181B] transition-colors touch-manipulation"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
