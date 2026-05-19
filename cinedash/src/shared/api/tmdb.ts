import axios, { AxiosInstance } from 'axios';
import { Movie, MovieDetails, MoviesResponse, GenresResponse } from '@/entities/movie';

interface TMDBMovie {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  genres?: Array<{ id: number; name: string }>;
  popularity: number;
  original_language: string;
  runtime?: number;
  tagline?: string;
  status?: string;
  budget?: number;
  revenue?: number;
  credits?: {
    cast: Array<{
      id: number;
      name: string;
      character: string;
      profile_path: string | null;
      order: number;
    }>;
  };
  videos?: {
    results: Array<{
      id: string;
      key: string;
      name: string;
      site: string;
      type: string;
      official: boolean;
    }>;
  };
}

interface TMDBGenre {
  id: number;
  name: string;
}

interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

const mapTMDBMovieToMovie = (tmdbMovie: TMDBMovie): Movie => ({
  id: tmdbMovie.id,
  title: tmdbMovie.title,
  overview: tmdbMovie.overview,
  releaseDate: tmdbMovie.release_date,
  posterPath: tmdbMovie.poster_path,
  backdropPath: tmdbMovie.backdrop_path,
  voteAverage: tmdbMovie.vote_average,
  genreIds: tmdbMovie.genre_ids ?? tmdbMovie.genres?.map(g => g.id) ?? [],
  genres: tmdbMovie.genres?.map(g => ({ id: g.id, name: g.name })),
  popularity: tmdbMovie.popularity,
  runtime: tmdbMovie.runtime,
  tagline: tmdbMovie.tagline,
  credits: tmdbMovie.credits ? {
    cast: tmdbMovie.credits.cast.map(member => ({
      id: member.id,
      name: member.name,
      character: member.character,
      profilePath: member.profile_path,
      order: member.order,
    })),
  } : undefined,
  videos: tmdbMovie.videos ? {
    results: tmdbMovie.videos.results,
  } : undefined,
});

const mapTMDBMovieToDetails = (tmdbMovie: TMDBMovie): MovieDetails => ({
  ...mapTMDBMovieToMovie(tmdbMovie),
  voteCount: tmdbMovie.vote_count,
  status: tmdbMovie.status ?? '',
  budget: tmdbMovie.budget ?? 0,
  revenue: tmdbMovie.revenue ?? 0,
  originalLanguage: tmdbMovie.original_language,
  genres: tmdbMovie.genres?.map(g => ({ id: g.id, name: g.name })) ?? [],
});

export class TMDBApiService {
  private client: AxiosInstance;

  constructor(apiKey: string, baseURL: string = 'https://api.themoviedb.org/3') {
    this.client = axios.create({
      baseURL,
      params: {
        api_key: apiKey,
      },
    });
  }

  async getTrendingMovies(page: number = 1): Promise<MoviesResponse> {
    const response = await this.client.get<TMDBResponse<TMDBMovie>>(
      '/trending/movie/day',
      { params: { page } }
    );

    return {
      page: response.data.page,
      results: response.data.results.map(mapTMDBMovieToMovie),
      totalPages: response.data.total_pages,
      totalResults: response.data.total_results,
    };
  }

  async getPopularMovies(page: number = 1): Promise<MoviesResponse> {
    const response = await this.client.get<TMDBResponse<TMDBMovie>>(
      '/movie/popular',
      { params: { page } }
    );

    return {
      page: response.data.page,
      results: response.data.results.map(mapTMDBMovieToMovie),
      totalPages: response.data.total_pages,
      totalResults: response.data.total_results,
    };
  }

  async searchMovies(
    query: string,
    page: number = 1,
    year?: number,
    minRating?: number
  ): Promise<MoviesResponse> {
    const params: Record<string, any> = { page, query };
    if (year) params['primary_release_year'] = year;
    if (minRating !== undefined) params['vote_average.gte'] = minRating;

    const response = await this.client.get<TMDBResponse<TMDBMovie>>(
      '/search/movie',
      { params }
    );

    return {
      page: response.data.page,
      results: response.data.results.map(mapTMDBMovieToMovie),
      totalPages: response.data.total_pages,
      totalResults: response.data.total_results,
    };
  }

  async discoverMovies(
    page: number = 1,
    genreIds?: number[],
    year?: number,
    minRating?: number,
    sortBy: string = 'popularity.desc'
  ): Promise<MoviesResponse> {
    const params: Record<string, any> = { page, sort_by: sortBy };
    if (genreIds && genreIds.length > 0) params['with_genres'] = genreIds.join(',');
    if (year) params['primary_release_year'] = year;
    if (minRating !== undefined) params['vote_average.gte'] = minRating;

    const response = await this.client.get<TMDBResponse<TMDBMovie>>(
      '/discover/movie',
      { params }
    );

    return {
      page: response.data.page,
      results: response.data.results.map(mapTMDBMovieToMovie),
      totalPages: response.data.total_pages,
      totalResults: response.data.total_results,
    };
  }

  async getMovieDetails(movieId: number): Promise<MovieDetails> {
    const response = await this.client.get<TMDBMovie>(`/movie/${movieId}`, {
      params: {
        append_to_response: 'credits,videos',
      },
    });

    return mapTMDBMovieToDetails(response.data);
  }

  async getMoviesByGenre(genreId: number, page: number = 1): Promise<MoviesResponse> {
    return this.discoverMovies(page, [genreId]);
  }

  async getGenres(): Promise<GenresResponse> {
    const response = await this.client.get<{ genres: TMDBGenre[] }>(
      '/genre/movie/list'
    );

    return {
      genres: response.data.genres.map(genre => ({
        id: genre.id,
        name: genre.name,
      })),
    };
  }
}

export const initTMDBService = (apiKey: string): TMDBApiService => {
  return new TMDBApiService(apiKey);
};

export const tmdbAPI = new TMDBApiService(
  import.meta.env.VITE_TMDB_API_KEY ?? ''
);
