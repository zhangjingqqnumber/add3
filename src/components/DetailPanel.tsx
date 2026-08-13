import {
  BODIES,
  EARTH_DIAMETER,
  NEPTUNE_AU,
  formatPeriod,
  type Body,
} from "../data/bodies";

interface Props {
  body: Body | null;
  open: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
}

function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-lg border border-white/[0.05] bg-white/[0.035] px-3.5 py-3 transition-colors hover:border-white/[0.12]">
      <p className="text-[10px] tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-1 font-num text-sm font-medium text-slate-100">
        {value}
      </p>
      {sub && <p className="mt-0.5 text-[11px] text-slate-400">{sub}</p>}
    </div>
  );
}

function CompareBar({
  label,
  valueLabel,
  pct,
  color,
}: {
  label: string;
  valueLabel: string;
  pct: number;
  color: string;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-[11px] text-slate-400">{label}</span>
        <span className="font-num text-xs text-slate-200">{valueLabel}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
        <div
          className="h-full rounded-full transition-[width] duration-700 ease-out"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color}, #fde68a)`,
          }}
        />
      </div>
    </div>
  );
}

export default function DetailPanel({ body, open, onClose, onSelect }: Props) {
  const idx = body ? BODIES.findIndex((b) => b.id === body.id) : -1;
  const prev = idx >= 0 ? BODIES[(idx - 1 + BODIES.length) % BODIES.length] : null;
  const next = idx >= 0 ? BODIES[(idx + 1) % BODIES.length] : null;
  const planetIndex = body
    ? BODIES.filter((b) => b.kind === "planet").findIndex((b) => b.id === body.id)
    : -1;

  const isStar = body?.kind === "star";
  const dRatio = body ? body.diameterKm / EARTH_DIAMETER : 0;
  const dPct = body
    ? Math.min(
        100,
        Math.max(5, (Math.log10(body.diameterKm / 4000) / Math.log10(1392700 / 4000)) * 100)
      )
    : 0;
  const aPct = body ? Math.max(3, (body.distanceAU / NEPTUNE_AU) * 100) : 0;

  return (
    <aside
      className={`absolute right-0 top-0 z-30 h-full w-[380px] max-w-[94vw] border-l border-white/[0.07] bg-[#080d1d]/[0.97] shadow-2xl shadow-black/60 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
      aria-hidden={!open}
    >
      {body && (
        <div
          key={body.id}
          className="panel-in panel-scroll h-full overflow-y-auto px-6 py-6"
        >
          {/* 頂部 */}
          <div className="relative">
            <button
              onClick={onClose}
              aria-label="關閉面板"
              className="absolute right-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-amber-300/50 hover:text-amber-200 active:scale-90"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <div className="flex items-center gap-4 pr-10">
              <div className="relative h-20 w-20 shrink-0">
                <div
                  className={`h-full w-full rounded-full ${isStar ? "sun-sphere" : ""}`}
                  style={{
                    background: `radial-gradient(circle at 32% 30%, ${body.colors.light}, ${body.colors.base} 48%, ${body.colors.dark} 92%)`,
                    boxShadow: isStar
                      ? undefined
                      : `0 0 40px ${body.colors.base}44, inset -6px -8px 18px rgba(0,0,0,0.4)`,
                  }}
                />
                {body.ring === "saturn" && (
                  <div
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[46%] w-[158%] rounded-[50%] border-2 border-[#e2c896]/60"
                    style={{ transform: "translate(-50%, -50%) rotate(-18deg)" }}
                  />
                )}
              </div>
              <div>
                <h2 className="font-display text-3xl font-black leading-none text-slate-50">
                  {body.nameZh}
                </h2>
                <p className="mt-1.5 font-num text-[11px] uppercase tracking-[0.3em] text-slate-500">
                  {body.nameEn}
                </p>
                <p
                  className="mt-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] tracking-wider"
                  style={{
                    color: body.colors.light,
                    background: `${body.colors.base}1f`,
                    border: `1px solid ${body.colors.base}44`,
                  }}
                >
                  {isStar ? "恆星 · G2V 黃矮星" : `行星 · 由內而外第 ${planetIndex + 1} 顆`}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-300">
            {body.intro}
          </p>

          {/* 數據網格 */}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <Stat
              label="直徑"
              value={`${body.diameterKm.toLocaleString()} km`}
              sub={
                isStar
                  ? `≈ ${(body.diameterKm / EARTH_DIAMETER).toFixed(0)} 倍地球`
                  : `≈ ${dRatio >= 1 ? dRatio.toFixed(dRatio >= 10 ? 1 : 2) : dRatio.toFixed(2)} 倍地球`
              }
            />
            <Stat
              label="與太陽距離"
              value={
                isStar
                  ? "—"
                  : `${body.distanceMkm.toLocaleString(undefined, {
                      maximumFractionDigits: 1,
                    })} 百萬 km`
              }
              sub={isStar ? "位於太陽系中心" : `${body.distanceAU.toFixed(2)} AU`}
            />
            <Stat
              label="公轉週期"
              value={formatPeriod(body.periodDays)}
              sub={isStar ? "行星皆繞其運行" : undefined}
            />
            <Stat label="自轉週期" value={body.rotation} />
            <Stat label="已知衛星" value={body.moons} />
            <Stat label="溫度" value={body.temperature} />
          </div>

          {/* 尺度對照 */}
          <div className="mt-6">
            <p className="mb-3 text-[11px] tracking-[0.25em] text-slate-500">
              尺度對照
            </p>
            <div className="space-y-4">
              {isStar ? (
                <CompareBar
                  label="佔太陽系總質量"
                  valueLabel="99.86%"
                  pct={99.86}
                  color={body.colors.base}
                />
              ) : (
                <>
                  <CompareBar
                    label="直徑（對數尺度 · 相對於地球）"
                    valueLabel={`${dRatio >= 1 ? dRatio.toFixed(dRatio >= 10 ? 0 : 1) : dRatio.toFixed(2)}×`}
                    pct={dPct}
                    color={body.colors.base}
                  />
                  <CompareBar
                    label="軌道半徑（相對於海王星）"
                    valueLabel={`${body.distanceAU.toFixed(2)} AU`}
                    pct={aPct}
                    color={body.colors.base}
                  />
                </>
              )}
            </div>
          </div>

          {/* 冷知識 */}
          <div
            className="mt-6 rounded-r-lg border-l-2 px-4 py-3.5"
            style={{
              borderColor: body.colors.base,
              background: `${body.colors.base}12`,
            }}
          >
            <p
              className="text-[11px] font-medium tracking-[0.25em]"
              style={{ color: body.colors.light }}
            >
              冷知識
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">
              {body.fact}
            </p>
          </div>

          {/* 上一顆 / 下一顆 */}
          <div className="mt-7 flex gap-2 pb-2">
            {prev && (
              <button
                onClick={() => onSelect(prev.id)}
                className="flex-1 rounded-lg border border-white/10 px-3.5 py-2.5 text-left transition hover:border-amber-300/40 hover:bg-amber-400/[0.06] active:scale-[0.98]"
              >
                <p className="text-[10px] text-slate-500">‹ 上一顆</p>
                <p className="mt-0.5 text-sm font-medium text-slate-200">
                  {prev.nameZh}
                </p>
              </button>
            )}
            {next && (
              <button
                onClick={() => onSelect(next.id)}
                className="flex-1 rounded-lg border border-white/10 px-3.5 py-2.5 text-right transition hover:border-amber-300/40 hover:bg-amber-400/[0.06] active:scale-[0.98]"
              >
                <p className="text-[10px] text-slate-500">下一顆 ›</p>
                <p className="mt-0.5 text-sm font-medium text-slate-200">
                  {next.nameZh}
                </p>
              </button>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
