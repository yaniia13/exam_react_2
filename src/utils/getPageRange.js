export function getPageRange(current, total) {
  if (total <= 0) return [1, 0];

  current = Math.max(1, Math.min(current, total));
  total = Math.max(0, total);

  const start = Math.max(1, current - 2);
  const end = Math.min(total, start + 4);

  const adjustedStart = Math.max(1, end - 4);

  return [adjustedStart, end];
}