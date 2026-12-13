export function photoUrl(photoId: string, width: number, heightRatio = 4 / 3): string {
  const height = Math.round(width * heightRatio);
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}
