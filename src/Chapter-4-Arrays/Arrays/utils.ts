export function averageScore(ratings: number[]): number {
  if (ratings.length === 0) return 0;

  let total: number = 0;
  for (let num of ratings) {
    total += num;
  }
  return total / ratings.length;
}
