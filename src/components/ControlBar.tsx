interface Props {
  playing: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  speed: number;
  onSpeed: (s: number) => void;
  days: number;
  showOrbits: boolean;
  showLabels: boolean;
  onToggleOrbits: () => void;
  onToggleLabels: () => void;
}

const SPEEDS = [0.5, 1, 2, 5, 10];

function Toggle({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition active:scale-95 ${
        active
          ? "border-amber-300/40 bg-amber-400/10 text-amber-200"
          : "border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200"
      }`}
    >
      <span
        className={`relative h-3.5 w-6 rounded-full transition-colors ${
          active ? "bg-amber-400/80" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-slate-100 transition-all ${
            active ? "left-3" : "left-0.5"
          }`}
        />
      </span>
      {label}
    </button>
  );
}

export default function ControlBar({
  playing,
  onTogglePlay,
  onReset,
  speed,
  onSpeed,
  days,
  showOrbits,
  showLabels,
  onToggleOrbits,
  onToggleLabels,
}: Props) {
  const years = days / 365.25;

  return (
    <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/[0.06] bg-[#060a17]/90 px-4 py-3 sm:px-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        {/* 播放控制 */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onTogglePlay}
            aria-label={playing ? "暫停" : "播放"}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-[#1a1205] shadow-lg shadow-amber-500/20 transition hover:bg-amber-300 active:scale-90"
          >
            {playing ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor">
                <path d="M8 5.14v13.72L19 12 8 5.14z" />
              </svg>
            )}
          </button>
          <button
            onClick={onReset}
            aria-label="重置時間"
            title="重置模擬時間"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-amber-300/60 hover:text-amber-200 active:scale-90"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M12 5V1.8L6.8 6 12 10.2V7a5 5 0 1 1-5 5H4.6a7.4 7.4 0 1 0 7.4-7z" />
            </svg>
          </button>
        </div>

        <div className="hidden h-6 w-px bg-white/[0.08] sm:block" />

        {/* 速度 */}
        <div className="flex items-center gap-1.5">
          <span className="mr-1 text-[10px] tracking-[0.25em] text-slate-500">
            速度
          </span>
          {SPEEDS.map((s) => (
            <button
              key={s}
              onClick={() => onSpeed(s)}
              className={`rounded-md px-2.5 py-1 font-num text-xs transition active:scale-90 ${
                speed === s
                  ? "bg-amber-400/15 text-amber-200 ring-1 ring-amber-300/40"
                  : "text-slate-400 hover:bg-white/[0.06] hover:text-slate-200"
              }`}
            >
              {s}×
            </button>
          ))}
        </div>

        <div className="hidden h-6 w-px bg-white/[0.08] sm:block" />

        {/* 顯示開關 */}
        <div className="flex items-center gap-2">
          <Toggle label="軌道" active={showOrbits} onClick={onToggleOrbits} />
          <Toggle label="標籤" active={showLabels} onClick={onToggleLabels} />
        </div>

        {/* 模擬時間 */}
        <div className="ml-auto text-right">
          <div className="flex items-baseline justify-end gap-1.5">
            <span className="font-num text-xl font-bold leading-none text-amber-200">
              {Math.floor(days).toLocaleString()}
            </span>
            <span className="text-[11px] text-slate-400">地球日</span>
          </div>
          <p className="mt-1 font-num text-[10px] leading-none text-slate-500">
            ≈ {years.toFixed(years < 10 ? 2 : 1)} 地球年 · 1× = 20 日/秒
          </p>
        </div>
      </div>
    </div>
  );
}
