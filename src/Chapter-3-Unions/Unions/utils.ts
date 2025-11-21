export function calculateApiCost(numReqs: number, tier?: string): number {
  // ?
  let total: number = 0;

  if (tier === "pro") total = numReqs * 0.05;
  else if (tier === "enterprise") total = numReqs * 0.03;
  else total = numReqs * 0.1;

  return total;
}
