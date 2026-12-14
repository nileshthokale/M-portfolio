import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { HeroStudioCanvas } from '../components/HeroStudioCanvas';
import portraitWebp from '../assets/hero/portrait.webp';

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
  const titleWrapRef = useRef<HTMLDivElement | null>(null);
  const bottomRowRef = useRef<HTMLDivElement | null>(null);
  const ghostParallaxRef = useRef<HTMLDivElement | null>(null);
  const backdropColourRef = useRef<HTMLImageElement | null>(null);
  const portraitColourRef = useRef<HTMLImageElement | null>(null);
  const ctaRef = useRef<HTMLAnchorElement | null>(null);
  const metadataRef = useRef<HTMLParagraphElement | null>(null);
  const pointerNdcRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [ghostFocused, setGhostFocused] = useState(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(min-width: 768px)').matches
      : false
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Track viewport width (desktop vs mobile opacity) & prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const widthMq = window.matchMedia('(min-width: 768px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEnv = () => {
      setIsDesktopViewport(widthMq.matches);
      setReducedMotion(motionMq.matches);
    };
    syncEnv();

    widthMq.addEventListener?.('change', syncEnv);
    motionMq.addEventListener?.('change', syncEnv);
    window.addEventListener('resize', syncEnv, { passive: true });
    return () => {
      widthMq.removeEventListener?.('change', syncEnv);
      motionMq.removeEventListener?.('change', syncEnv);
      window.removeEventListener('resize', syncEnv);
    };
  }, []);

  // Wait for preloader completion before revealing the ghost portrait
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionMq?.matches) {
      setPreloaderDone(true);
      return;
    }

    const preloaderSelector = '[role="dialog"][aria-label="Loading portfolio"]';
    if (!document.querySelector(preloaderSelector)) {
      const raf = requestAnimationFrame(() => setPreloaderDone(true));
      return () => cancelAnimationFrame(raf);
    }

    const markDone = () => setPreloaderDone(true);
    window.addEventListener('portfolio-preloader-done', markDone, { once: true });

    const observer = new MutationObserver(() => {
      if (!document.querySelector(preloaderSelector)) {
        observer.disconnect();
        markDone();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('portfolio-preloader-done', markDone);
      observer.disconnect();
    };
  }, []);

  // Subtle GPU-accelerated scroll parallax on hero text blocks & ghost portrait (0.4x speed + fade out)
  useEffect(() => {
    const motionMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionMq?.matches) {
      if (ghostParallaxRef.current) {
        ghostParallaxRef.current.style.transform = '';
        ghostParallaxRef.current.style.opacity = '';
      }
      return;
    }

    let ticking = false;
    let rafId = 0;

    const updateParallax = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const vh = window.innerHeight || 900;

      if (scrollY <= vh * 1.4) {
        if (titleWrapRef.current) {
          titleWrapRef.current.style.transform = `translate3d(0, ${(scrollY * 0.12).toFixed(1)}px, 0)`;
        }
        if (bottomRowRef.current) {
          bottomRowRef.current.style.transform = `translate3d(0, ${(scrollY * 0.06).toFixed(1)}px, 0)`;
        }
        if (ghostParallaxRef.current) {
          // Moves up at ~0.4x scroll speed (offsets downward by 0.55x scroll) and fades out gradually
          const ghostY = scrollY * 0.55;
          const ghostScrollOpacity = Math.max(0, 1 - scrollY / (vh * 0.85));
          ghostParallaxRef.current.style.transform = `translate3d(0, ${ghostY.toFixed(1)}px, 0)`;
          ghostParallaxRef.current.style.opacity = ghostScrollOpacity.toFixed(3);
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

  // 3D parallax NDC update + desktop ghost mouse proximity
  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const rect = sec.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ratioX = x / Math.max(1, rect.width);

    pointerNdcRef.current = {
      x: ratioX * 2 - 1,
      y: -((y / Math.max(1, rect.height)) * 2 - 1),
    };

    // Colour reveal: each photo layer is black-and-white, with a full-colour
    // copy on top. Hovering THE PHOTO (right side) fades the whole photo to
    // colour; hovering the text/left side leaves it black-and-white.
    if (!reducedMotion && e.pointerType !== 'touch') {
      const wrap = ghostParallaxRef.current;
      let overPhoto = false;
      if (wrap) {
        const wr = wrap.getBoundingClientRect();
        overPhoto =
          e.clientX >= wr.left && e.clientX <= wr.right &&
          e.clientY >= wr.top && e.clientY <= wr.bottom;
      }
      const v = overPhoto ? '1' : '0';
      if (backdropColourRef.current) backdropColourRef.current.style.opacity = v;
      if (portraitColourRef.current) portraitColourRef.current.style.opacity = v;
    }

    if (!reducedMotion && e.pointerType !== 'touch' && isDesktopViewport) {
      const nearRight = ratioX >= 0.48;
      setGhostFocused((prev) => (prev !== nearRight ? nearRight : prev));
    }
  };

  const handleHeroPointerLeave = () => {
    pointerNdcRef.current = { x: 0, y: 0 };
    setGhostFocused(false);
    if (backdropColourRef.current) backdropColourRef.current.style.opacity = '0';
    if (portraitColourRef.current) portraitColourRef.current.style.opacity = '0';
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

  const portraitBaseOpacity = isDesktopViewport
    ? ghostFocused
      ? 1
      : 0.95
    : 0.45;

  const portraitFilter =
    isDesktopViewport && ghostFocused && !reducedMotion
      ? 'grayscale(100%) contrast(1.14) brightness(1)'
      : 'grayscale(100%) contrast(1.08) brightness(0.96)';

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative min-h-screen w-full bg-[#000000] text-[#FAFAFA] flex flex-col justify-between overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* 0. Full-Screen Colour Backdrop (Idea 4: the portrait, blurred and darkened, fills the whole hero) */}
      <div
        className="pointer-events-none absolute inset-0 z-[0] overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={preloaderDone ? { opacity: 1 } : { opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 1.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative h-full w-full"
        >
          <img
            src={portraitWebp}
            alt=""
            width={576}
            height={952}
            decoding="async"
            className="block h-full w-full object-cover object-right-top scale-[1.18] select-none"
            style={{ filter: 'blur(26px) brightness(0.5) saturate(1.1) grayscale(100%)' }}
          />
          {/* Full-colour copy, faded in over the whole photo on hover */}
          <img
            ref={backdropColourRef}
            src={portraitWebp}
            alt=""
            width={576}
            height={952}
            decoding="async"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block h-full w-full object-cover object-right-top scale-[1.18] select-none"
            style={{
              filter: 'blur(26px) brightness(0.5) saturate(1.1)',
              opacity: 0,
              transition: 'opacity 0.6s ease',
            }}
          />
        </motion.div>
        {/* Dark gradients keep the left-side text perfectly readable over the photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
      </div>

      {/* 1. Full-Screen Colour Portrait Layer (sharp, top-right, full height, ABOVE the 3D Data Wave so the wave animation never draws on the photo) */}
      <div
        ref={ghostParallaxRef}
        className="pointer-events-none absolute top-0 left-0 right-0 flex h-full w-full justify-center z-[10] will-change-transform lg:left-auto lg:block lg:w-auto"
        aria-hidden="true"
      >
        <motion.div
          initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 }}
          animate={
            preloaderDone
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 1.06 }
          }
          transition={{
            duration: reducedMotion ? 0 : 1.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="h-full w-auto will-change-transform"
        >
          <div
            className="relative h-full w-auto overflow-hidden hero-fullscreen-mask"
            style={{
              opacity: portraitBaseOpacity,
              transition: reducedMotion
                ? 'none'
                : 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div
              className="relative h-full w-auto"
              style={{ clipPath: 'inset(0 0 0 6%)' }}
            >
              <img
                src={portraitWebp}
                alt=""
                width={576}
                height={952}
                decoding="async"
                fetchPriority="high"
                className="block h-[92%] w-auto max-w-none object-cover object-right-top hero-ghost-idle-drift select-none lg:h-full"
                style={{
                  filter: portraitFilter,
                  transition: reducedMotion
                    ? 'none'
                    : 'filter 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              {/* Full-colour copy, faded in over the whole photo on hover */}
              <img
                ref={portraitColourRef}
                src={portraitWebp}
                alt=""
                width={576}
                height={952}
                decoding="async"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 block h-[92%] w-full object-cover object-right-top hero-ghost-idle-drift select-none lg:h-full"
                style={{ opacity: 0, transition: 'opacity 0.6s ease' }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade so the portrait & backdrop melt smoothly into the next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-[11] bg-gradient-to-t from-black/80 to-transparent"
        aria-hidden="true"
      />

      {/* 2. Interactive 3D Neural Network Background (renders above the blurred backdrop, below the sharp portrait) */}
      <HeroStudioCanvas pointerNdcRef={pointerNdcRef} />

      {/* 4. Main Studio Editorial Content Layer (pointer-events-none wrapper lets canvas drag freely) */}
      <div className="pointer-events-none relative z-20 w-full max-w-[1380px] mx-auto flex-1 flex flex-col justify-between px-4 sm:px-8 lg:px-12 pt-24 sm:pt-28 lg:pt-32 pb-6">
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
                ' — passionate about crafting bold web apps, AI solutions '
              )}
             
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
