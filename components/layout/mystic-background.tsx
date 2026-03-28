export function MysticBackground() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(120%_70%_at_50%_10%,rgba(55,35,93,0.45),rgba(9,11,22,0.98)_45%,rgba(3,4,12,1)_100%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 mystic-grid-overlay" />
      <div className="pointer-events-none fixed inset-0 -z-10 mystic-stars" />
      <div className="pointer-events-none fixed inset-0 -z-10 mystic-fog" />
    </>
  );
}
