export function TarotCardBack() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[18px] border border-violet-200/25 bg-[linear-gradient(160deg,rgba(34,25,64,0.92),rgba(9,10,28,0.98))] p-2 text-indigo-100/80">
      <div className="absolute inset-[6px] rounded-[14px] border border-amber-200/15" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(193,154,92,0.2),transparent_35%),radial-gradient(circle_at_80%_75%,rgba(122,89,169,0.22),transparent_40%)]" />
      <div className="relative flex h-full items-center justify-center rounded-[13px] border border-violet-100/10">
        <div className="grid place-items-center gap-3 text-center">
          <span className="text-xl text-amber-100/70">✶</span>
          <span className="font-serif text-[11px] tracking-[0.24em] text-indigo-100/65">
            ARCANA
          </span>
          <span className="text-xl text-amber-100/70">✶</span>
        </div>
      </div>
    </div>
  );
}
