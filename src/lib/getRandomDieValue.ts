export function getRandomDieValue(min: number = 1, max: number = 6): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
