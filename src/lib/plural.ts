export function countLabel(count: number, singular: string, plural: string) {
  if (count === 1) return `1 ${singular}`;
  const lastTwo = count % 100;
  const needsDe = count > 0 && (lastTwo === 0 || lastTwo >= 20);
  return `${count} ${needsDe ? "de " : ""}${plural}`;
}
