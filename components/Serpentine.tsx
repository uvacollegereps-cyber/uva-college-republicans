// Flag stripes that follow the curve of the serpentine garden walls on Grounds.
const WAVE = 400;
const line = (y: number) => {
  let d = `M -${WAVE} ${y}`;
  for (let x = -WAVE; x < 2000; x += WAVE / 2) {
    const dir = (x / (WAVE / 2)) % 2 === 0 ? -1 : 1;
    d += ` c ${WAVE * 0.18} ${dir * 58}, ${WAVE * 0.32} ${dir * 58}, ${WAVE / 2} 0`;
  }
  return d;
};

export function Serpentine({ stripes = 7, className = '' }: { stripes?: number; className?: string }) {
  return (
    <svg className={`serpentine ${className}`} viewBox={`0 0 1600 ${stripes * 28 + 92}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Array.from({ length: stripes }, (_, i) => (
        <path key={i} d={line(60 + i * 28)} pathLength={1} style={{ animationDelay: `${i * 70}ms` }} className={i % 2 ? 'alt' : ''} />
      ))}
    </svg>
  );
}
