import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroStudioCanvasProps {
  pointerNdcRef: React.MutableRefObject<{ x: number; y: number }>;
}

function createCircularDotTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size / 2;
  ctx.clearRect(0, 0, size, size);
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half * 0.85);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.45, 'rgba(250, 250, 250, 0.92)');
  grad.addColorStop(0.72, 'rgba(212, 212, 216, 0.35)');
  grad.addColorStop(1, 'rgba(212, 212, 216, 0)');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(half, half, half * 0.85, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export const HeroStudioCanvas: React.FC<HeroStudioCanvasProps> = ({
  pointerNdcRef,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x09090b, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09090b, 0.095);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.2, 6.8);

    // Monochrome Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    const keyLight = new THREE.DirectionalLight(0xfafafa, 1.5);
    keyLight.position.set(5, 6, 6);
    const rimLight = new THREE.DirectionalLight(0xa1a1aa, 0.9);
    rimLight.position.set(-5, -3, 4);
    scene.add(ambient, keyLight, rimLight);

    const rootAnchor = new THREE.Group();
    scene.add(rootAnchor);

    const dotTexture = createCircularDotTexture();

    // Data Wave: 3D undulating dot-matrix grid with cursor ripple
    const waveGroup = new THREE.Group();
    const planeGeo = new THREE.PlaneGeometry(11.5, 7.6, 56, 36);
    planeGeo.rotateX(-Math.PI * 0.38);

    const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
    const basePositions = new Float32Array(posAttr.array.length);
    basePositions.set(posAttr.array);

    const wavePointsMat = new THREE.PointsMaterial({
      color: 0xd4d4d8,
      size: 0.085,
      map: dotTexture ?? undefined,
      alphaTest: 0.02,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const wavePoints = new THREE.Points(planeGeo, wavePointsMat);
    waveGroup.add(wavePoints);

    const latticeMat = new THREE.MeshBasicMaterial({
      color: 0x3f3f46,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const latticeMesh = new THREE.Mesh(planeGeo, latticeMat);
    waveGroup.add(latticeMesh);

    waveGroup.position.y = -0.35;
    waveGroup.rotation.z = -0.06;
    rootAnchor.add(waveGroup);

    const updateSize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();

      const isDesktop = w >= 1024;
      rootAnchor.position.set(isDesktop ? 1.05 : 0, isDesktop ? -0.35 : -0.55, 0);
    };

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
    updateSize();

    // Drag rotation & parallax inertia state
    let isDragging = false;
    let lastPointer = { x: 0, y: 0 };
    let dragRot = { x: 0, y: 0 };
    let dragVel = { x: 0, y: 0 };
    let parallaxRot = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointer = { x: e.clientX, y: e.clientY };
      container.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointer.x;
      const dy = e.clientY - lastPointer.y;
      lastPointer = { x: e.clientX, y: e.clientY };
      dragVel.y = dx * 0.0055;
      dragVel.x = dy * 0.0055;
      dragRot.y += dragVel.y;
      dragRot.x += dragVel.x;
    };

    const onPointerUp = () => {
      isDragging = false;
      container.style.cursor = 'grab';
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    window.addEventListener('resize', updateSize, { passive: true });

    const motionMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let reducedMotion = Boolean(motionMq?.matches);
    const onMotionChange = (ev: MediaQueryListEvent) => {
      reducedMotion = ev.matches;
    };
    motionMq?.addEventListener?.('change', onMotionChange);

    let rafId = 0;
    let lastFrame = performance.now();
    const startTime = lastFrame;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;
      const elapsed = (now - startTime) / 1000;

      const p = pointerNdcRef.current;
      const targetParallaxX = -p.y * 0.18;
      const targetParallaxY = p.x * 0.24;
      parallaxRot.x += (targetParallaxX - parallaxRot.x) * Math.min(1, dt * 5.5);
      parallaxRot.y += (targetParallaxY - parallaxRot.y) * Math.min(1, dt * 5.5);

      if (!isDragging) {
        dragRot.x += dragVel.x;
        dragRot.y += dragVel.y;
        dragVel.x *= 0.93;
        dragRot.y *= 0.93;
      }

      rootAnchor.rotation.x = parallaxRot.x + dragRot.x;
      rootAnchor.rotation.y = parallaxRot.y + dragRot.y;

      // Undulating sine-wave field with cursor ripple
      const arr = posAttr.array as Float32Array;
      const t = reducedMotion ? 0 : elapsed;
      const cursorX = p.x * 3.8;
      const cursorZ = -p.y * 2.5;

      for (let i = 0; i < posAttr.count; i++) {
        const i3 = i * 3;
        const bx = basePositions[i3];
        const by = basePositions[i3 + 1];
        const bz = basePositions[i3 + 2];

        const waveA = Math.sin(bx * 0.72 + t * 1.15) * 0.32;
        const waveB = Math.cos(bz * 0.85 - t * 0.9) * 0.24;

        const dx = bx - cursorX;
        const dz = bz - cursorZ;
        const dist = Math.sqrt(dx * dx + dz * dz);
        const ripple = Math.exp(-dist * 0.45) * Math.sin(dist * 2.6 - t * 3.2) * 0.38;

        arr[i3 + 1] = by + waveA + waveB + ripple;
      }
      posAttr.needsUpdate = true;

      if (!reducedMotion) {
        waveGroup.rotation.y = Math.sin(t * 0.14) * 0.08;
      }

      renderer?.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', updateSize);
      motionMq?.removeEventListener?.('change', onMotionChange);

      rootAnchor.remove(waveGroup);
      planeGeo.dispose();
      wavePointsMat.dispose();
      latticeMat.dispose();
      dotTexture?.dispose();

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [pointerNdcRef]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 z-[5] opacity-55 lg:opacity-100 cursor-grab active:cursor-grabbing select-none"
      aria-hidden="true"
    />
  );
};
