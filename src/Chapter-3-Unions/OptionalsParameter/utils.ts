export function estimateResponseTime(
  promptLength: number = 100,
  modelType: string = "text"
): number {
  // ?
  let time: number = 0;
  switch (modelType) {
    case "text":
      time = 2 + 0.01 * promptLength;
      break;
    case "image":
      time = 5 + 0.02 * promptLength;
      break;
    case "code":
      time = 3 + 0.05 * promptLength;
      break;
    default:
      break;
  }

  return Math.round(time);
}
