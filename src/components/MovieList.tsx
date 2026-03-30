import { useDispatch, useSelector } from 'react-redux';
import { MovieInput } from './MovieInput';
import { removeMovie } from '../redux/movieSlice';
import type { RootState } from '../redux/store';

export interface Movie {
  id: number;
  name: string
}

export const MovieList = () => {
  // state.reducer.state
  const movies: Movie[] = useSelector((state: RootState) => state.movies.movies);

  const dispatch = useDispatch();
  const handleRemoveMovie = (movieId: number) => {
    dispatch(removeMovie(movieId));
  };

  return (
    <div>
      <MovieInput />
      <h1>Movie List</h1>
      {movies.map((movie) => (
        <div key={movie.id}>
          <label key={movie.id}>{movie.name}</label>
          <button
            key={`button-${movie.id}`}
            onClick={() => handleRemoveMovie(movie.id)}
          >
            Delete Movie
          </button>
        </div>
      ))}
    </div>
  );
};
