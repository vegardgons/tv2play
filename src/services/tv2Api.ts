import type { MovieListItem, Tv2FeedPage, Tv2FeedSection } from '../types';

const FEED_PATH = '/api/v4/feeds/page_01jwxh2p1me02sbhyxmht24cbp';

/**
 * Fetches the page feed and flattens all sections into a single movie list.
 * We only pull the stable bits needed for the basic view: title, image, labels, url.
 */
export async function fetchAllMovies(): Promise<MovieListItem[]> {
  const res = await fetch(FEED_PATH, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data: Tv2FeedPage = await res.json();
  
  console.log('API Response structure:', Object.keys(data));
  console.log('Feeds array length:', data.feeds?.length);

  // The JSON page has an array `feeds` of sections; each section has a `content` array with items.
  const sections: Tv2FeedSection[] = Array.isArray(data.feeds) ? data.feeds : [];

  const items: MovieListItem[] = sections
    .flatMap((section) => Array.isArray(section.content) ? section.content : [])
    // Filter out any malformed items defensively
    .filter((it: any) => it && it.title && it.image && it.image.src && it.url)
    // De-duplicate by id or url if a movie appears in multiple sections
    .reduce<MovieListItem[]>((acc, cur) => {
      const key = cur.content_id ?? cur.url;
      if (!acc.find((m) => (m.content_id ?? m.url) === key)) acc.push(cur as MovieListItem);
      return acc;
    }, []);

  console.log('Final items count:', items.length);
  if (items.length > 0) {
    console.log('First item:', items[0]);
  }

  return items;
}