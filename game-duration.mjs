export function gameDuration(count) {
  if (!Number.isSafeInteger(count) || count < 1) throw new RangeError('Invalid participant count');
  const gameplay = count <= 5 ? 10 : count <= 10 ? 15 : count <= 25 ? 20 : count <= 50 ? 23 : 25;
  return { gameplay, showcase: 5, total: gameplay + 5 };
}
