// The registered mark sits against the k, only in the name SozoRock Health.
export function Name({children}: {children: string}) {
  const [a, b] = children.split(/(?<=SozoRock)(?= Health\b)/);
  return b ? <>{a}<sup className="r">®</sup>{b}</> : <>{a}</>;
}
