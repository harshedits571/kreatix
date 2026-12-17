// Valid Next.js Image Optimization widths: 384, 640, 750, 828, 1080, 1200
export function getOptimizedImageUrl(src, width = 640, quality = 75) {
  if (!src || typeof src !== 'string') return '';
  const trimmed = src.trim();
  if (
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('/_next/image') ||
    trimmed.endsWith('.svg')
  ) {
    return trimmed;
  }
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('/')) {
    return `/_next/image?url=${encodeURIComponent(trimmed)}&w=${width}&q=${quality}`;
  }
  return trimmed;
}
