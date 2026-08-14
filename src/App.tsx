import { useEffect, useState } from "react";
import { BODIES } from "./data/bodies";
import OrreryCanvas from "./components/OrreryCanvas";
import DetailPanel from "./components/DetailPanel";
import ControlBar from "./components/ControlBar";
import BodyNav from "./components/BodyNav";

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="mr-1.5 rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-num text-[10px] text-slate-300">
      {children}
    </kbd>
  );
}

export default function App() {
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showOrbits, setShowOrbits] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [days, setDays] = useState(0);
  const [resetToken, setResetToken] = useState(0);

  const selected = BODIES.find((b) => b.id === selectedId) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON")
        return;
      if (e.code === "Space") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        setSelectedId((prev) => {
          const idx = BODIES.findIndex((b) => b.id === prev);
          const d = e.key === "ArrowRight" ? 1 : -1;
          return BODIES[(idx + d + BODIES.length) % BODIES.length].id;
        });
      } else if (e.key === "Escape") {
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden font-body">
      {/* 軌道儀畫布 */}
      <OrreryCanvas
        playing={playing}
        speed={speed}
        selectedId={selectedId}
        showOrbits={showOrbits}
        showLabels={showLabels}
        panelOpen={!!selected}
        resetToken={resetToken}
        onSelect={setSelectedId}
        onDays={setDays}
      />

      {/* 暗角 */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 52%, rgba(3,5,12,0.55) 100%)",
        }}
      />

      {/* 標題區 */}
      <header className="fade-up pointer-events-none absolute left-5 top-5 z-20 sm:left-8 sm:top-7">
        <p className="font-num text-[10px] uppercase tracking-[0.4em] text-amber-200/70 sm:text-[11px]">
          Interactive Orrery · 互動軌道儀
        </p>
        <h1 className="mt-2 font-display text-3xl font-black leading-tight text-slate-50 sm:text-[44px]">
          太陽系<span className="text-amber-300">軌道</span>儀
        </h1>
        <p className="mt-2.5 max-w-[300px] text-xs leading-relaxed text-slate-400 sm:text-[13px]">
          八大行星依真實週期比例繞行——點擊任一星球查看數據，
          或調整時間流速，觀察內外行星的速度差異。
        </p>
      </header>

      {/* 快捷鍵提示 */}
      <div
        className={`pointer-events-none absolute right-6 top-7 z-10 hidden flex-col items-end gap-2 text-[11px] text-slate-500 transition-opacity duration-300 lg:flex ${
          selected ? "opacity-0" : "opacity-100"
        }`}
      >
        <span>
          <Kbd>Space</Kbd>播放／暫停
        </span>
        <span>
          <Kbd>←</Kbd>
          <Kbd>→</Kbd>切換星球
        </span>
        <span>
          <Kbd>Esc</Kbd>關閉面板
        </span>
      </div>

      {/* 左側星球導覽 */}
      <BodyNav selectedId={selectedId} onSelect={setSelectedId} />

      {/* 數據面板 */}
      <DetailPanel
        body={selected}
        open={!!selected}
        onClose={() => setSelectedId(null)}
        onSelect={setSelectedId}
      />

      {/* 比例說明 */}
      <p className="pointer-events-none absolute bottom-[92px] left-5 z-10 max-w-[250px] text-[10px] leading-relaxed text-slate-600 sm:left-8 sm:text-[11px]">
        ※ 行星大小與軌道半徑經壓縮處理，非真實等比例；
        公轉週期與科學數據為真實值。
      </p>

      {/* 控制列 */}
      <ControlBar
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        onReset={() => setResetToken((t) => t + 1)}
        speed={speed}
        onSpeed={setSpeed}
        days={days}
        showOrbits={showOrbits}
        showLabels={showLabels}
        onToggleOrbits={() => setShowOrbits((v) => !v)}
        onToggleLabels={() => setShowLabels((v) => !v)}
      />
    </div>
  );
}
