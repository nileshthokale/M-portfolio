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
    scene.fog = new THREE.FogExp2(0x09090b, 0.065);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.2, 6.8);

    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    const keyLight = new THREE.DirectionalLight(0xfafafa, 1.5);
    keyLight.position.set(5, 6, 6);
    const rimLight = new THREE.DirectionalLight(0xa1a1aa, 0.9);
    rimLight.position.set(-5, -3, 4);
    scene.add(ambient, keyLight, rimLight);

    const rootAnchor = new THREE.Group();
    scene.add(rootAnchor);

    const dotTexture = createCircularDotTexture();

    // Interactive Neural / Cyber Particle Network with dynamic synaptic lines & pulses
    const neuralGroup = new THREE.Group();
    const NODE_COUNT = 74;
    const MAX_SEGMENTS = NODE_COUNT * NODE_COUNT;
    const CONNECT_DIST = 1.85;

    const nodePositions = new Float32Array(NODE_COUNT * 3);
    const nodeHomes = new Float32Array(NODE_COUNT * 3);
    const nodePhases = new Float32Array(NODE_COUNT * 3);
    const nodeColors = new Float32Array(NODE_COUNT * 3);

    const palette = [
      new THREE.Color(0xfafafa),
      new THREE.Color(0xa78bfa), // soft violet
      new THREE.Color(0xf472b6), // soft pink
      new THREE.Color(0x94a3b8),
    ];

    for (let i = 0; i < NODE_COUNT; i++) {
      const i3 = i * 3;
      // Evenly stratified grid + jitter so nodes never clump into one corner
      const cols = 10;
      const rows = Math.ceil(NODE_COUNT / cols);
      const col = i % cols;
      const row = Math.floor(i / cols);
      const hx = ((col + 0.5) / cols - 0.52) * 8.6 + (Math.random() - 0.5) * 0.7;
      const hy = ((row + 0.5) / rows - 0.5) * 4.8 + (Math.random() - 0.5) * 0.55;
      const hz = (Math.random() - 0.5) * 2.8;

      nodePositions[i3] = nodeHomes[i3] = hx;
      nodePositions[i3 + 1] = nodeHomes[i3 + 1] = hy;
      nodePositions[i3 + 2] = nodeHomes[i3 + 2] = hz;

      nodePhases[i3] = Math.random() * Math.PI * 2;
      nodePhases[i3 + 1] = 0.35 + Math.random() * 0.45;
      nodePhases[i3 + 2] = 0.25 + Math.random() * 0.35;

      const c = palette[i % palette.length];
      nodeColors[i3] = c.r;
      nodeColors[i3 + 1] = c.g;
      nodeColors[i3 + 2] = c.b;
    }

    const nodesGeo = new THREE.BufferGeometry();
    const nodesPosAttr = new THREE.BufferAttribute(nodePositions, 3);
    nodesGeo.setAttribute('position', nodesPosAttr);
    nodesGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const nodesMat = new THREE.PointsMaterial({
      size: 0.14,
      map: dotTexture ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      alphaTest: 0.02,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nodesMesh = new THREE.Points(nodesGeo, nodesMat);
    neuralGroup.add(nodesMesh);

    const linePositions = new Float32Array(MAX_SEGMENTS * 6);
    const lineColors = new Float32Array(MAX_SEGMENTS * 6);
    const linesGeo = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(linePositions, 3);
    const lineColAttr = new THREE.BufferAttribute(lineColors, 3);
    linesGeo.setAttribute('position', linePosAttr);
    linesGeo.setAttribute('color', lineColAttr);
    linesGeo.setDrawRange(0, 0);

    const linesMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const linesMesh = new THREE.LineSegments(linesGeo, linesMat);
    neuralGroup.add(linesMesh);

    rootAnchor.add(neuralGroup);

    const updateSize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const aspect = w / Math.max(1, h);
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      // Pull camera back on narrow portrait viewports so the full network fits cleanly on mobile
      camera.position.z = aspect < 1 ? Math.min(11.8, Math.max(7.4, 5.4 / Math.max(0.45, aspect))) : 6.8;
      camera.updateProjectionMatrix();

      const isDesktop = w >= 1024;
      rootAnchor.position.set(isDesktop ? -0.25 : 0, isDesktop ? 0 : -0.1, 0);
    };

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
    updateSize();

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
      const t = (now - startTime) / 1000;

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

      const cursorX = p.x * 4.0;
      const cursorY = p.y * 2.2;
      const hasPointer = Math.abs(p.x) > 0.001 || Math.abs(p.y) > 0.001;

      if (!reducedMotion) {
        for (let i = 0; i < NODE_COUNT; i++) {
          const i3 = i * 3;
          const phase = nodePhases[i3];
          const speedX = nodePhases[i3 + 1];
          const speedY = nodePhases[i3 + 2];

          // Smooth organic orbit around each node's stratified home position (never clumps)
          let tx = nodeHomes[i3] + Math.sin(t * speedX + phase) * 0.48;
          let ty = nodeHomes[i3 + 1] + Math.cos(t * speedY + phase * 1.3) * 0.42;
          const tz = nodeHomes[i3 + 2] + Math.sin(t * 0.4 + phase) * 0.28;

          // Gentle cursor repulsion ripple when pointer is active
          if (hasPointer) {
            const dx = tx - cursorX;
            const dy = ty - cursorY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = 1.9;
            if (dist < radius && dist > 0.001) {
              const push = (1 - dist / radius) * 0.55;
              tx += (dx / dist) * push;
              ty += (dy / dist) * push;
            }
          }

          const lerp = Math.min(1, dt * 6);
          nodePositions[i3] += (tx - nodePositions[i3]) * lerp;
          nodePositions[i3 + 1] += (ty - nodePositions[i3 + 1]) * lerp;
          nodePositions[i3 + 2] += (tz - nodePositions[i3 + 2]) * lerp;
        }
        nodesPosAttr.needsUpdate = true;
      }

      let vertexIdx = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        const i3 = i * 3;
        const ax = nodePositions[i3];
        const ay = nodePositions[i3 + 1];
        const az = nodePositions[i3 + 2];

        for (let j = i + 1; j < NODE_COUNT; j++) {
          const j3 = j * 3;
          const bx = nodePositions[j3];
          const by = nodePositions[j3 + 1];
          const bz = nodePositions[j3 + 2];

          const dx = ax - bx;
          const dy = ay - by;
          const dz = az - bz;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < CONNECT_DIST * CONNECT_DIST) {
            const alpha = 1 - Math.sqrt(distSq) / CONNECT_DIST;
            const k = vertexIdx * 3;
            linePositions[k] = ax;
            linePositions[k + 1] = ay;
            linePositions[k + 2] = az;
            linePositions[k + 3] = bx;
            linePositions[k + 4] = by;
            linePositions[k + 5] = bz;

            const pulse = 0.55 + 0.45 * Math.sin(t * 2.4 + (i + j) * 0.4);
            const r = 0.52 * alpha * pulse;
            const g = 0.44 * alpha * pulse;
            const b = 0.92 * alpha * pulse;
            lineColors[k] = r;
            lineColors[k + 1] = g;
            lineColors[k + 2] = b;
            lineColors[k + 3] = r * 0.85;
            lineColors[k + 4] = g * 0.95;
            lineColors[k + 5] = b;

            vertexIdx += 2;
          }
        }
      }
      linesGeo.setDrawRange(0, vertexIdx);
      linePosAttr.needsUpdate = true;
      lineColAttr.needsUpdate = true;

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

      rootAnchor.remove(neuralGroup);
      nodesGeo.dispose();
      nodesMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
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
      className="absolute inset-0 z-[5] opacity-55 lg:opacity-95 cursor-grab active:cursor-grabbing select-none"
      aria-hidden="true"
    />
  );
};
