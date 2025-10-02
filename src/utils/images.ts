/**
 * Convert a list thumbnail URL to a proper movie poster.
 * Replaces location=list with location=moviePoster and appends dimensions.
 */
export function toPoster(imageUrl: string, width = 300, height = 450) {
  const url = new URL(imageUrl);
  // Replace location param
  if (url.searchParams.get('location') === 'list') {
    url.searchParams.set('location', 'moviePoster');
  }
  // Ensure width/height
  url.searchParams.set('width', String(width));
  url.searchParams.set('height', String(height));
  return url.toString();
}