import { createSlice } from '@reduxjs/toolkit';
import type { Movie } from '../components/MovieList';

type MoviesLS = typeof initialState['movies']

const initialState = {
  movies: [
    {
      id: 1,
      name: 'Harry Potter',
    },
    {
      id: 2,
      name: 'Men in Black',
    },
  ],
};

const savedMovies = JSON.parse(localStorage.getItem('movies') ?? 'null');
const initialStateLS = savedMovies ? { movies: savedMovies } : initialState;

const updateMoviesLS = (movies: MoviesLS) => {
  localStorage.setItem('movies', JSON.stringify(movies));
};

const movieSlice = createSlice({
  name: 'movies',
  initialState: initialStateLS,
  // State for the slice
  reducers: {
    addMovie: (state, action) => {
      const newMovie = {
        id: state.movies.length
          ? state.movies[state.movies.length - 1].id + 1
          : 1,
        name: action.payload,
      };
      state.movies.push(newMovie);
      updateMoviesLS(state.movies)
    },
    removeMovie: (state: { movies: Movie[]}, action) => {
      // action.payload = movieId (from handleRemoveMovie)
      state.movies = state.movies.filter(
        (movie) => movie.id !== action.payload,
      );
      updateMoviesLS(state.movies)
    },
  },
});

export const { addMovie, removeMovie } = movieSlice.actions;
export default movieSlice.reducer;
