import { BODIES } from "../data/bodies";

interface Props {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function BodyNav({ selectedId, onSelect }: Props) {
  return (
    <nav
      className="fade-up absolute left-3 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-2.5 sm:left-5"
      aria-label="星球快速導覽"
    >
      {BODIES.map((b) => {
        const active = selectedId === b.id;
        const isStar = b.kind === "star";
        return (
          <button
            key={b.id}
            onClick={() => onSelect(b.id)}
            aria-label={b.nameZh}
            className="group relative flex items-center justify-center p-1"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                isStar ? "h-4 w-4" : "h-3 w-3"
              } ${active ? "scale-125" : "group-hover:scale-125"}`}
              style={{
                background: `radial-gradient(circle at 35% 30%, ${b.colors.light}, ${b.colors.base} 55%, ${b.colors.dark})`,
                boxShadow: active
                  ? `0 0 14px ${b.colors.base}, 0 0 0 2px rgba(255,255,255,0.55)`
                  : `0 0 ${isStar ? 12 : 6}px ${b.colors.base}88`,
              }}
            />
            <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded border border-white/10 bg-[#0a0f22]/95 px-2 py-1 text-[11px] text-slate-200 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
              {b.nameZh}
              <span className="ml-1 font-num text-[9px] tracking-wider text-slate-500">
                {b.nameEn}
              </span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
