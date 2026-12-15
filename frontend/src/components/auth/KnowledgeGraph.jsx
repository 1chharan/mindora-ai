import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

// 20 normalized nodes across the left panel with slow organic drift parameters
const NODES = [
  { x: 0.12, y: 0.14, dx: 0.014, dy: 0.012, speed: 0.25, phase: 0.2 },
  { x: 0.34, y: 0.1, dx: 0.012, dy: 0.015, speed: 0.21, phase: 1.4 },
  { x: 0.62, y: 0.13, dx: 0.016, dy: 0.01, speed: 0.23, phase: 2.6 },
  { x: 0.86, y: 0.18, dx: 0.012, dy: 0.014, speed: 0.19, phase: 3.5 },
  { x: 0.2, y: 0.29, dx: 0.015, dy: 0.011, speed: 0.27, phase: 0.9 },
  { x: 0.48, y: 0.26, dx: 0.011, dy: 0.014, speed: 0.22, phase: 2.1 },
  { x: 0.76, y: 0.32, dx: 0.014, dy: 0.013, speed: 0.24, phase: 4.1 },
  { x: 0.1, y: 0.47, dx: 0.013, dy: 0.015, speed: 0.2, phase: 1.7 },
  { x: 0.36, y: 0.44, dx: 0.015, dy: 0.011, speed: 0.26, phase: 3.1 },
  { x: 0.64, y: 0.48, dx: 0.012, dy: 0.016, speed: 0.18, phase: 0.6 },
  { x: 0.9, y: 0.5, dx: 0.011, dy: 0.013, speed: 0.24, phase: 2.8 },
  { x: 0.22, y: 0.65, dx: 0.016, dy: 0.012, speed: 0.22, phase: 4.5 },
  { x: 0.5, y: 0.64, dx: 0.013, dy: 0.015, speed: 0.25, phase: 1.1 },
  { x: 0.78, y: 0.67, dx: 0.014, dy: 0.011, speed: 0.2, phase: 3.8 },
  { x: 0.12, y: 0.83, dx: 0.012, dy: 0.013, speed: 0.23, phase: 2.3 },
  { x: 0.38, y: 0.82, dx: 0.015, dy: 0.012, speed: 0.19, phase: 5.0 },
  { x: 0.62, y: 0.84, dx: 0.011, dy: 0.014, speed: 0.26, phase: 0.4 },
  { x: 0.86, y: 0.82, dx: 0.013, dy: 0.011, speed: 0.21, phase: 1.9 },
  { x: 0.46, y: 0.92, dx: 0.012, dy: 0.008, speed: 0.22, phase: 3.3 },
  { x: 0.72, y: 0.93, dx: 0.014, dy: 0.008, speed: 0.2, phase: 4.8 },
];

const EDGES = [
  [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [2, 6], [3, 6],
  [4, 5], [5, 6], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [6, 10],
  [7, 8], [8, 9], [9, 10], [7, 11], [8, 11], [8, 12], [9, 12], [9, 13],
  [10, 13], [11, 12], [12, 13], [11, 14], [11, 15], [12, 15], [12, 16],
  [13, 16], [13, 17], [14, 15], [15, 16], [16, 17], [15, 18], [16, 18],
  [16, 19], [17, 19], [18, 19],
];

// Closed loop path along connected edges for the traveling gold dot
const LOOP_PATH = [0, 1, 5, 9, 13, 16, 15, 11, 8, 4, 0];

export default function KnowledgeGraph() {
  const canvasRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    let rafId = 0;
    let lastDraw = 0;
    let width = 0;
    let height = 0;
    const nodeGlow = new Float32Array(NODES.length);
    let lastHopIndex = -1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec, animate) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const positions = NODES.map((n) => {
        const ox = animate ? Math.sin(timeSec * n.speed + n.phase) * n.dx : 0;
        const oy = animate
          ? Math.cos(timeSec * n.speed * 0.85 + n.phase) * n.dy
          : 0;
        return {
          x: (n.x + ox) * width,
          y: (n.y + oy) * height,
        };
      });

      // Thin low-contrast purple edges
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.14)';
      ctx.beginPath();
      for (const [a, b] of EDGES) {
        ctx.moveTo(positions[a].x, positions[a].y);
        ctx.lineTo(positions[b].x, positions[b].y);
      }
      ctx.stroke();

      // Purple nodes + gold node glow decay
      for (let i = 0; i < positions.length; i++) {
        if (animate && nodeGlow[i] > 0) {
          nodeGlow[i] = Math.max(0, nodeGlow[i] - 0.025);
        }
        const glow = nodeGlow[i];
        const p = positions[i];

        if (glow > 0.01) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 7 + glow * 4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 179, 1, ${(glow * 0.22).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle =
          glow > 0.05
            ? `rgba(245, 179, 1, ${(0.35 + glow * 0.55).toFixed(3)})`
            : 'rgba(124, 58, 237, 0.28)';
        ctx.fill();
      }

      // Traveling gold dot moving node to node along LOOP_PATH
      if (animate) {
        const hopDuration = 1.6; // seconds per edge
        const totalHops = LOOP_PATH.length - 1;
        const cyclePos = (timeSec / hopDuration) % totalHops;
        const hopIndex = Math.floor(cyclePos);
        const hopT = cyclePos - hopIndex;
        // Ease in-out along each edge
        const easedT = hopT * hopT * (3 - 2 * hopT);

        const fromIdx = LOOP_PATH[hopIndex];
        const toIdx = LOOP_PATH[hopIndex + 1];

        if (hopIndex !== lastHopIndex) {
          nodeGlow[fromIdx] = 1;
          lastHopIndex = hopIndex;
        }
        if (hopT > 0.92) {
          nodeGlow[toIdx] = Math.max(nodeGlow[toIdx], (hopT - 0.92) / 0.08);
        }

        const from = positions[fromIdx];
        const to = positions[toIdx];
        const gx = from.x + (to.x - from.x) * easedT;
        const gy = from.y + (to.y - from.y) * easedT;

        ctx.beginPath();
        ctx.arc(gx, gy, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 179, 1, 0.18)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(gx, gy, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 179, 1, 0.78)';
        ctx.fill();
      }
    };

    resize();

    if (shouldReduceMotion || !desktopQuery.matches) {
      drawFrame(0, false);
    }

    const tick = (now) => {
      if (document.hidden || shouldReduceMotion || !desktopQuery.matches) {
        rafId = 0;
        return;
      }
      if (now - lastDraw >= 33) {
        lastDraw = now;
        drawFrame(now / 1000, true);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || document.hidden || shouldReduceMotion || !desktopQuery.matches) {
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    };

    const handleResize = () => {
      resize();
      if (shouldReduceMotion || !desktopQuery.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        drawFrame(0, false);
      } else {
        startLoop();
      }
    };

    startLoop();
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', handleResize);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
    />
  );
}
