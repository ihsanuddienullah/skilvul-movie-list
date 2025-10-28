export interface IMovie {
  id: number;
  title: string;
  year: number;
  genre: string[];
  director: string;
  rating: number;
  poster: string;
  plot: string;
}

export interface IMovies {
  movies: IMovie[];
}