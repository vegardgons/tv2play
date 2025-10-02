// Minimal types for what we actually consume
export interface MovieLabel {
  text: string;
  type: string;
}

export interface MovieImage {
  src: string; // e.g. https://images-prod.ai.tv2.no/v2/image-packs/...
}

export interface MovieListItem {
  id?: string; // not guaranteed on feed items; use content_id or url
  content_id?: string;
  title: string;
  description?: string;
  image: MovieImage;
  url: string; // e.g. "/film/oppenheimer-re0vpx5k"
  labels?: MovieLabel[];
}

export interface Tv2FeedSection {
  id: string;
  title: string;
  content: MovieListItem[]; // section items
}

export interface Tv2FeedPage {
  feeds: Tv2FeedSection[]; // array of sections
}
