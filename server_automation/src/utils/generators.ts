export function generateRandomKey(): string {
  return Math.random().toString().slice(2, 8);
}