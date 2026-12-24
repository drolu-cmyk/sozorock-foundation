import type {CSSProperties} from 'react';

// A count drawn as people, coins, locks or blocks. Each place reads "x y style step": a position, which class it takes, and its turn to appear.
export function Figures({of, className, viewBox, label, classes, at}: {of: string; className: string; viewBox: string; label?: string; classes: string[]; at: string}) {
  return (
    <svg className={className} viewBox={viewBox} role={label ? 'img' : undefined} aria-label={label}>
      {at.split(',').map((spot, n) => {
        const [x, y, c, i] = spot.split(' ');
        return <use key={n} href={`#${of}`} x={x} y={y} className={(c && classes[+c]) || undefined} style={i ? ({'--i': +i} as CSSProperties) : undefined} />;
      })}
    </svg>
  );
}
