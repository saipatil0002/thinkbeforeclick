import { useEffect, useRef, useCallback } from 'react';

// ─── Particle Types ───
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  opacity: number;
  pulseSpeed: number;
  pulsePhase: number;
  color: [number, number, number]; // RGB
  type: 'dot' | 'ring' | 'diamond';
}

interface Orb {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  hue: number;
  saturation: number;
  lightness: number;
  blur: number;
}

interface GridLine {
  angle: number;
  offset: number;
  speed: number;
  opacity: number;
}

// ─── Constants ───
const PALETTE: [number, number, number][] = [
  [79, 142, 247],   // #4F8EF7 primary
  [0, 212, 255],    // #00D4FF secondary
  [99, 102, 241],   // indigo-500
  [139, 92, 246],   // violet-500
  [56, 189, 248],   // sky-400
  [34, 211, 238],   // cyan-400
  [79, 142, 247],   // primary repeat
];

export default function BackgroundAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return () => {};
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return () => {};

    let animId: number;
    let t = 0;
    let particles: Particle[] = [];
    let orbs: Orb[] = [];
    let gridLines: GridLine[] = [];
    let w = 0;
    let h = 0;

    // ─── Mouse tracking ───
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouseMove);

    // ─── Resize ───
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene();
    };

    const buildScene = () => {
      // Particles — floating connected nodes
      const count = Math.min(Math.floor((w * h) / 12000), 120);
      particles = Array.from({ length: count }, () => {
        const type = Math.random() < 0.7 ? 'dot' : Math.random() < 0.5 ? 'ring' : 'diamond';
        const baseRadius = type === 'dot' ? Math.random() * 2.5 + 0.8 :
                           type === 'ring' ? Math.random() * 3 + 1.5 :
                           Math.random() * 2 + 1;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: baseRadius,
          baseRadius,
          opacity: Math.random() * 0.6 + 0.2,
          pulseSpeed: Math.random() * 0.015 + 0.008,
          pulsePhase: Math.random() * Math.PI * 2,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          type,
        };
      });

      // Large blurry gradient orbs
      orbs = Array.from({ length: 5 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: Math.random() * 300 + 200,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        hue: 200 + Math.random() * 80,
        saturation: 70 + Math.random() * 30,
        lightness: 15 + Math.random() * 15,
        blur: 80 + Math.random() * 60,
      }));

      // Perspective grid lines
      gridLines = Array.from({ length: 24 }, (_, i) => ({
        angle: (i / 24) * Math.PI * 2,
        offset: Math.random() * 200,
        speed: 0.3 + Math.random() * 0.4,
        opacity: 0.015 + Math.random() * 0.025,
      }));
    };

    // ─── Drawing Layers ───

    /** Deep dark blue gradient base */
    const drawBackground = () => {
      const grad = ctx.createLinearGradient(0, 0, w * 0.3, h);
      grad.addColorStop(0, '#0A0E1A');
      grad.addColorStop(0.35, '#0C1225');
      grad.addColorStop(0.65, '#0E1630');
      grad.addColorStop(1, '#0A0E1A');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle vignette
      const vignette = ctx.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, h * 0.9);
      vignette.addColorStop(0, 'rgba(0,0,0,0)');
      vignette.addColorStop(1, 'rgba(0,0,0,0.5)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);
    };

    /** Slow-moving blurry color orbs */
    const drawOrbs = () => {
      orbs.forEach(orb => {
        orb.x += orb.vy;
        orb.y += orb.vy;
        // Wrap
        if (orb.x < -orb.radius) orb.x = w + orb.radius;
        if (orb.x > w + orb.radius) orb.x = -orb.radius;
        if (orb.y < -orb.radius) orb.y = h + orb.radius;
        if (orb.y > h + orb.radius) orb.y = -orb.radius;

        const pulse = Math.sin(t * 0.003 + orb.hue) * 0.15 + 0.85;
        const r = orb.radius * pulse;
        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, r);
        grad.addColorStop(0, `hsla(${orb.hue}, ${orb.saturation}%, ${orb.lightness}%, 0.12)`);
        grad.addColorStop(0.5, `hsla(${orb.hue}, ${orb.saturation}%, ${orb.lightness}%, 0.04)`);
        grad.addColorStop(1, `hsla(${orb.hue}, ${orb.saturation}%, ${orb.lightness}%, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(orb.x - r, orb.y - r, r * 2, r * 2);
      });
    };

    /** Animated perspective grid radiating from center */
    const drawGrid = () => {
      const cx = w * 0.5;
      const cy = h * 0.5;

      // Concentric hexagonal rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.0003);
      for (let ring = 1; ring <= 8; ring++) {
        const r = ring * 90 + Math.sin(t * 0.005 + ring) * 10;
        const alpha = Math.max(0.01, 0.04 - ring * 0.004);
        ctx.strokeStyle = `rgba(59,130,246,${alpha})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i - Math.PI / 6;
          const px = r * Math.cos(angle);
          const py = r * Math.sin(angle);
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();

      // Radiating lines
      gridLines.forEach(line => {
        line.offset = (line.offset + line.speed) % 600;
        const endX = cx + Math.cos(line.angle) * (h * 0.9);
        const endY = cy + Math.sin(line.angle) * (h * 0.9);
        const grad = ctx.createLinearGradient(cx, cy, endX, endY);
        grad.addColorStop(0, `rgba(59,130,246,0)`);
        grad.addColorStop(0.3, `rgba(59,130,246,${line.opacity})`);
        grad.addColorStop(1, `rgba(6,182,212,0)`);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.4;
        ctx.stroke();
      });
    };

    /** Floating glowing particles with connections */
    const drawParticles = () => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const maxDist = 160;
      const mouseInfluence = 200;

      // Connections first (behind particles)
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.18;
            const [r1, g1, b1] = a.color;
            const [r2, g2, b2] = b.color;
            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            grad.addColorStop(0, `rgba(${r1},${g1},${b1},${alpha})`);
            grad.addColorStop(1, `rgba(${r2},${g2},${b2},${alpha})`);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = grad;
            ctx.stroke();
          }
        }
      }

      // Draw each particle
      particles.forEach(p => {
        // Mouse interaction — gently push particles away
        const dxM = p.x - mx;
        const dyM = p.y - my;
        const distM = Math.sqrt(dxM * dxM + dyM * dyM);
        if (distM < mouseInfluence && distM > 0) {
          const force = (1 - distM / mouseInfluence) * 0.08;
          p.vx += (dxM / distM) * force;
          p.vy += (dyM / distM) * force;
        }

        // Damping
        p.vx *= 0.998;
        p.vy *= 0.998;

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        const pulse = Math.sin(t * p.pulseSpeed + p.pulsePhase) * 0.4 + 0.6;
        const r = p.baseRadius * pulse;
        const alpha = p.opacity * pulse;
        const [cr, cg, cb] = p.color;

        // Outer glow
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 12);
        glow.addColorStop(0, `rgba(${cr},${cg},${cb},${alpha * 0.25})`);
        glow.addColorStop(0.4, `rgba(${cr},${cg},${cb},${alpha * 0.08})`);
        glow.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 12, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Core shape
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha})`;
        if (p.type === 'dot') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'ring') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${cr},${cg},${cb},${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
          // Inner bright dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 0.3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha * 1.5})`;
          ctx.fill();
        } else {
          // Diamond
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(t * 0.01 + p.pulsePhase);
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.lineTo(r * 0.7, 0);
          ctx.lineTo(0, r);
          ctx.lineTo(-r * 0.7, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      });
    };

    /** Horizontal scan lines */
    const drawScanLines = () => {
      // Slow-moving scan beam
      const scanY = ((t * 0.4) % (h + 200)) - 100;
      const beamGrad = ctx.createLinearGradient(0, scanY - 80, 0, scanY + 80);
      beamGrad.addColorStop(0, 'rgba(59,130,246,0)');
      beamGrad.addColorStop(0.5, 'rgba(59,130,246,0.04)');
      beamGrad.addColorStop(1, 'rgba(59,130,246,0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, scanY - 80, w, 160);

      // Thin bright line
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(w, scanY);
      ctx.strokeStyle = 'rgba(147,197,253,0.06)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Second scan, slower
      const scan2Y = ((t * 0.25 + h * 0.6) % (h + 200)) - 100;
      ctx.beginPath();
      ctx.moveTo(0, scan2Y);
      ctx.lineTo(w, scan2Y);
      ctx.strokeStyle = 'rgba(56,189,248,0.04)';
      ctx.lineWidth = 0.5;
      ctx.stroke();
    };

    /** Corner + edge cyber decorations */
    const drawCyberOverlay = () => {
      const cornerSize = 60;
      const a = 0.08 + Math.sin(t * 0.01) * 0.03;
      ctx.strokeStyle = `rgba(59,130,246,${a})`;
      ctx.lineWidth = 1;

      // Top-left bracket
      ctx.beginPath();
      ctx.moveTo(20, 20 + cornerSize);
      ctx.lineTo(20, 20);
      ctx.lineTo(20 + cornerSize, 20);
      ctx.stroke();

      // Top-right bracket
      ctx.beginPath();
      ctx.moveTo(w - 20 - cornerSize, 20);
      ctx.lineTo(w - 20, 20);
      ctx.lineTo(w - 20, 20 + cornerSize);
      ctx.stroke();

      // Bottom-left
      ctx.beginPath();
      ctx.moveTo(20, h - 20 - cornerSize);
      ctx.lineTo(20, h - 20);
      ctx.lineTo(20 + cornerSize, h - 20);
      ctx.stroke();

      // Bottom-right
      ctx.beginPath();
      ctx.moveTo(w - 20 - cornerSize, h - 20);
      ctx.lineTo(w - 20, h - 20);
      ctx.lineTo(w - 20, h - 20 - cornerSize);
      ctx.stroke();

      // Subtle "THINK BEFORE CLICK" watermark
      ctx.save();
      ctx.font = '600 10px monospace';
      ctx.textAlign = 'center';
      const textAlpha = 0.03 + Math.sin(t * 0.008) * 0.015;
      ctx.fillStyle = `rgba(96,165,250,${textAlpha})`;
      const brandText = 'THINK · BEFORE · CLICK'.repeat(3);
      ctx.fillText(brandText, w / 2, h - 8);
      ctx.restore();
    };

    /** Floating data bytes — tiny text bits drifting upward */
    const dataBytes: { x: number; y: number; speed: number; char: string; opacity: number }[] = [];
    const initDataBytes = () => {
      for (let i = 0; i < 25; i++) {
        dataBytes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          speed: 0.3 + Math.random() * 0.5,
          char: ['01', '10', '0x', 'FF', 'A3', '7E', '<<', '>>', '{}', '[]'][Math.floor(Math.random() * 10)],
          opacity: Math.random() * 0.08 + 0.02,
        });
      }
    };

    const drawDataBytes = () => {
      ctx.font = '9px monospace';
      dataBytes.forEach(d => {
        d.y -= d.speed;
        if (d.y < -20) {
          d.y = h + 20;
          d.x = Math.random() * w;
        }
        ctx.fillStyle = `rgba(56,189,248,${d.opacity})`;
        ctx.fillText(d.char, d.x, d.y);
      });
    };

    // ─── Animation Loop ───
    const animate = () => {
      t++;
      drawBackground();
      drawOrbs();
      drawGrid();
      drawDataBytes();
      drawParticles();
      drawScanLines();
      drawCyberOverlay();
      animId = requestAnimationFrame(animate);
    };

    resize();
    initDataBytes();
    window.addEventListener('resize', resize);
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  useEffect(() => {
    const cleanup = init();
    return cleanup;
  }, [init]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
