export function findNumUniqueLabels(formattedAddresses: string[]): number {
  return new Set(formattedAddresses).size;
}
