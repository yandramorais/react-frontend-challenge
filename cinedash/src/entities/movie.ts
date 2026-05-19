export type GenreId = number;
export type MovieId = number;

export interface Genre {
  id: GenreId;
  name: string;
}

export interface Movie {
  id: MovieId;
  title: string;
  overview: string;
  releaseDate: string;
  posterPath: string | null;
  backdropPath: string | null;
  voteAverage: number;
  genreIds: GenreId[];
  genres?: Genre[];
  popularity: number;
  runtime?: number;
  tagline?: string;
  credits?: {
    cast: CastMember[];
  };
  videos?: {
    results: Video[];
  };
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profilePath: string | null;
  order: number;
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

export interface MoviesResponse {
  page: number;
  results: Movie[];
  totalPages: number;
  totalResults: number;
}

export interface GenresResponse {
  genres: Genre[];
}

export interface MovieFilters {
  searchQuery: string;
  genreIds: GenreId[];
  yearRange: {
    start: number;
    end: number;
  };
  minRating: number;
}

export interface MovieDetails extends Movie {
  voteCount: number;
  status: string;
  budget: number;
  revenue: number;
  originalLanguage: string;
  genres: Genre[];
}

export interface MovieListResponse {
  page: number;
  movies: Movie[];
  totalPages: number;
  totalResults: number;
  hasMore: boolean;
}
