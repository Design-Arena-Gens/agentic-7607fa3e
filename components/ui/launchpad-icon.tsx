'use client';

export default function LaunchpadIcon() {
  const dots = new Array(9).fill(null);
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {dots.map((_, index) => (
        <span
          key={index}
          className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-white/80 to-white/40 shadow-[0_2px_4px_rgba(255,255,255,0.2)]"
        />
      ))}
    </div>
  );
}
