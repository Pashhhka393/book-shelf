const colors = [
  "bg-amber-300 shadow-amber-300/60",
  "bg-rose-400 shadow-rose-400/60",
  "bg-emerald-400 shadow-emerald-400/60",
  "bg-sky-400 shadow-sky-400/60",
];

const bulbCount = 24;

export const Garland = () => {
  return (
    <div
      className="flex justify-between border-t-2 border-emerald-900/25 px-2 pt-2"
      aria-hidden="true"
    >
      {Array.from({ length: bulbCount }, (_, index) => {
        const progress = index / (bulbCount - 1);
        const sag = Math.sin(progress * Math.PI) * 10;

        return (
          <span
            key={index}
            className={`h-2.5 w-2.5 rounded-full shadow-lg motion-safe:animate-pulse ${colors[index % colors.length]}`}
            style={{
              transform: `translateY(${sag}px)`,
              animationDelay: `${index * 0.08}s`,
            }}
          />
        );
      })}
    </div>
  );
};
