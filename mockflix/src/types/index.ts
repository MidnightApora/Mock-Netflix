export interface Movie {
  id: number;
  title: string;
  description: string;
  year: number;
  rating: string; // e.g. "PG-13", "TV-MA"
  score: number; // 0-100 match %
  duration: string; // e.g. "2h 28m"
  genres: string[];
  cast: string[];
  director: string;
  thumbnailUrl: string; // landscape thumbnail
  posterUrl: string; // portrait poster
  backdropUrl: string; // wide hero image
  trailerKey: string; // YouTube video ID
  isNetflixOriginal?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  seasons?: number; // for TV shows
  type: 'movie' | 'show';
}

export interface Profile {
  id: number;
  name: string;
  avatarUrl: string;
  color: string;
  isKids?: boolean;
}

export interface MovieRow {
  id: string;
  title: string;
  movies: Movie[];
  isTop10?: boolean;
}
