import { useEffect, useRef, useState } from "react";
import { BODIES, type Body } from "../data/bodies";

const BASE_DAYS_PER_SEC = 20;
const MAX_ORBIT = 380;

interface Props {
  playing: boolean;
  speed: number;
  selectedId: string | null;
  showOrbits: boolean;
  showLabels: boolean;
  panelOpen: boolean;
  resetToken: number;
  onSelect: (id: string | null) => void;
  onDays: (days: number) => void;
}

interface Star {
  nx: number;
  ny: number;
  r: number;
  ph: number;
  sp: number;
  a: number;
}
interface Asteroid {
  rU: number;
  a0: number;
  period: number;
  size: number;
  alpha: number;
}
interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
}
interface Pos {
  id: string;
  x: number;
  y: number;
  r: number;
}

function drawSaturnRing(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  back: boolean
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.32);
  const rx = r * 2.15;
  const ry = r * 0.62;
  const pass = (mul: number, width: number, style: string) => {
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      rx * mul,
      ry * mul,
      0,
      back ? Math.PI : 0,
      back ? Math.PI * 2 : Math.PI
    );
    ctx.strokeStyle = style;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  pass(1, Math.max(2, r * 0.5), "rgba(214,188,138,0.34)");
  pass(0.93, Math.max(1, r * 0.15), "rgba(242,222,178,0.5)");
  ctx.restore();
}

export default function OrreryCanvas(props: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef(props);
  propsRef.current = props;

  const [hoverBody, setHoverBody] = useState<Body | null>(null);

  const simDaysRef = useRef(0);
  const offsetXRef = useRef(0);
  const starsRef = useRef<Star[]>([]);
  const rocksRef = useRef<Asteroid[]>([]);
  const meteorsRef = useRef<Meteor[]>([]);
  const nextMeteorRef = useRef(3);
  const posRef = useRef<Pos[]>([]);
  const hoverIdRef = useRef<string | null>(null);

  useEffect(() => {
    simDaysRef.current = 0;
    propsRef.current.onDays(0);
  }, [props.resetToken]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;

    if (rocksRef.current.length === 0) {
      rocksRef.current = Array.from({ length: 300 }, () => ({
        rU: 198 + Math.random() * 22,
        a0: Math.random() * Math.PI * 2,
        period: 1400 + Math.random() * 1100,
        size: 0.5 + Math.random() * 1.1,
        alpha: 0.1 + Math.random() * 0.28,
      }));
    }

    const makeStars = () => {
      const n = Math.max(120, Math.round((w * h) / 4200));
      starsRef.current = Array.from({ length: n }, () => ({
        nx: Math.random(),
        ny: Math.random(),
        r:
          Math.random() < 0.85
            ? 0.6 + Math.random() * 0.7
            : 1.3 + Math.random() * 0.9,
        ph: Math.random() * Math.PI * 2,
        sp: 0.4 + Math.random() * 1.4,
        a: 0.22 + Math.random() * 0.6,
      }));
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      makeStars();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let raf = 0;
    let last = performance.now();
    let t = 0;
    let lastSent = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      t += dt;
      const p = propsRef.current;
      if (p.playing) simDaysRef.current += dt * BASE_DAYS_PER_SEC * p.speed;
      const days = simDaysRef.current;

      if (now - lastSent > 150) {
        lastSent = now;
        p.onDays(days);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // ── 星空 ──
      ctx.fillStyle = "#cdd8ee";
      for (const s of starsRef.current) {
        const tw = 0.6 + 0.4 * Math.sin(t * s.sp + s.ph);
        ctx.globalAlpha = s.a * tw;
        ctx.beginPath();
        ctx.arc(s.nx * w, s.ny * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // ── 流星 ──
      if (t > nextMeteorRef.current) {
        nextMeteorRef.current = t + 4 + Math.random() * 6;
        meteorsRef.current.push({
          x: Math.random() * w * 0.7,
          y: Math.random() * h * 0.3,
          vx: 260 + Math.random() * 220,
          vy: 120 + Math.random() * 130,
          life: 0,
          max: 0.9 + Math.random() * 0.5,
        });
      }
      meteorsRef.current = meteorsRef.current.filter((m) => m.life < m.max);
      ctx.lineCap = "round";
      for (const m of meteorsRef.current) {
        m.life += dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        const k = Math.sin(Math.PI * (m.life / m.max));
        const tx = m.x - m.vx * 0.16;
        const ty = m.y - m.vy * 0.16;
        const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
        g.addColorStop(0, `rgba(255,255,255,${0.85 * k})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      }

      const fit = Math.min(w, h) / 2 - 54;
      const scale = Math.max(0.2, fit / MAX_ORBIT);
      const targetOff =
        p.panelOpen && w > 860 ? -Math.min(170, w * 0.12) : 0;
      offsetXRef.current +=
        (targetOff - offsetXRef.current) * Math.min(1, dt * 5);
      const cx = w / 2 + offsetXRef.current;
      const cy = h / 2 + 4;

      // ── 軌道 ──
      for (const b of BODIES) {
        if (b.kind === "star") continue;
        const sel = p.selectedId === b.id;
        if (!p.showOrbits && !sel) continue;
        const r = b.orbitRadius * scale;
        if (sel) {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = `${b.colors.base}55`;
          ctx.lineWidth = 3.5;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = sel ? b.colors.light : "rgba(148,163,199,0.15)";
        ctx.lineWidth = sel ? 1.2 : 1;
        ctx.stroke();
      }

      // ── 小行星帶 ──
      ctx.fillStyle = "#9aa3b5";
      for (const a of rocksRef.current) {
        const ang = a.a0 + (Math.PI * 2 * days) / a.period;
        const rr = a.rU * scale;
        ctx.globalAlpha = a.alpha;
        ctx.fillRect(
          cx + Math.cos(ang) * rr,
          cy + Math.sin(ang) * rr,
          a.size,
          a.size
        );
      }
      ctx.globalAlpha = 1;

      const positions: Pos[] = [];

      // ── 星球 ──
      for (const b of BODIES) {
        const isStar = b.kind === "star";
        const ang =
          b.initialAngle +
          (isStar ? 0 : (Math.PI * 2 * days) / b.periodDays);
        const orb = b.orbitRadius * scale;
        const x = isStar ? cx : cx + Math.cos(ang) * orb;
        const y = isStar ? cy : cy + Math.sin(ang) * orb;
        const r = Math.max(
          2.5,
          b.size * Math.min(1.25, Math.max(0.6, scale * 1.15))
        );
        positions.push({ id: b.id, x, y, r });

        if (isStar) {
          const pulse = 1 + 0.05 * Math.sin(t * 1.7);
          const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 4.6 * pulse);
          glow.addColorStop(0, "rgba(255,198,92,0.4)");
          glow.addColorStop(0.35, "rgba(255,150,50,0.14)");
          glow.addColorStop(1, "rgba(255,120,30,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, r * 4.6 * pulse, 0, Math.PI * 2);
          ctx.fill();
        }

        if (b.ring === "saturn") drawSaturnRing(ctx, x, y, r, true);

        const g = ctx.createRadialGradient(
          x - r * 0.35,
          y - r * 0.42,
          r * 0.12,
          x,
          y,
          r
        );
        g.addColorStop(0, b.colors.light);
        g.addColorStop(0.5, b.colors.base);
        g.addColorStop(1, b.colors.dark);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        if (b.ring === "saturn") drawSaturnRing(ctx, x, y, r, false);

        if (b.ring === "uranus") {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(1.35);
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 1.75, r * 0.5, 0, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(154,223,216,0.22)";
          ctx.lineWidth = Math.max(1.5, r * 0.12);
          ctx.stroke();
          ctx.restore();
        }

        // 地球的月球
        if (b.id === "earth") {
          const ma = 1 + (Math.PI * 2 * days) / 27.3;
          const mr = r + Math.max(6, r * 0.9);
          ctx.fillStyle = "rgba(214,222,233,0.9)";
          ctx.beginPath();
          ctx.arc(
            x + Math.cos(ma) * mr,
            y + Math.sin(ma) * mr * 0.85,
            Math.max(1.2, r * 0.22),
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        // 懸停指示
        if (hoverIdRef.current === b.id && p.selectedId !== b.id) {
          ctx.beginPath();
          ctx.arc(x, y, r + 7, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255,255,255,0.5)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // 選取指示
        if (p.selectedId === b.id) {
          ctx.setLineDash([4, 6]);
          ctx.lineDashOffset = -t * 22;
          ctx.strokeStyle = b.colors.light;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(x, y, r + 9, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.strokeStyle = "rgba(255,255,255,0.14)";
          ctx.beginPath();
          ctx.arc(x, y, r + 16, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (p.showLabels || p.selectedId === b.id) {
          ctx.font = '500 12px "Noto Sans TC", sans-serif';
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle =
            p.selectedId === b.id
              ? "#fde68a"
              : "rgba(203,213,225,0.78)";
          ctx.fillText(b.nameZh, x, y - r - 13);
        }
      }
      posRef.current = positions;
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  const hitTest = (mx: number, my: number): Body | null => {
    let best: Body | null = null;
    let bestD = Infinity;
    for (const b of BODIES) {
      const pos = posRef.current.find((pp) => pp.id === b.id);
      if (!pos) continue;
      const d = Math.hypot(mx - pos.x, my - pos.y);
      const thr = Math.max(14, pos.r + 8);
      if (d < thr && d < bestD) {
        bestD = d;
        best = b;
      }
    }
    return best;
  };

  const updateTip = (hit: Body | null) => {
    const tip = tipRef.current;
    if (!tip) return;
    if (hit) {
      const pos = posRef.current.find((pp) => pp.id === hit.id);
      if (pos) {
        tip.style.left = `${pos.x}px`;
        tip.style.top = `${pos.y - pos.r - 12}px`;
        tip.style.opacity = "1";
      }
    } else {
      tip.style.opacity = "0";
    }
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const hit = hitTest(e.clientX - rect.left, e.clientY - rect.top);
    canvas.style.cursor = hit ? "pointer" : "default";
    const id = hit ? hit.id : null;
    if (id !== hoverIdRef.current) {
      hoverIdRef.current = id;
      setHoverBody(hit);
    }
    updateTip(hit);
  };

  const onLeave = () => {
    hoverIdRef.current = null;
    setHoverBody(null);
    updateTip(null);
  };

  const onClickCanvas = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const hit = hitTest(e.clientX - rect.left, e.clientY - rect.top);
    propsRef.current.onSelect(hit ? hit.id : null);
  };

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="block"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={onClickCanvas}
      />
      <div
        ref={tipRef}
        className="pointer-events-none absolute z-30 opacity-0 transition-opacity duration-150"
        style={{ transform: "translate(-50%, -100%)" }}
      >
        {hoverBody && (
          <div className="rounded-md border border-white/10 bg-[#0a0f22]/95 px-3 py-1.5 text-center shadow-xl shadow-black/40">
            <p className="text-[13px] font-medium leading-tight text-slate-100">
              {hoverBody.nameZh}
              <span className="ml-1.5 font-num text-[10px] tracking-wider text-slate-500">
                {hoverBody.nameEn}
              </span>
            </p>
            <p className="mt-0.5 text-[10px] leading-tight text-amber-200/70">
              點擊查看資料
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
