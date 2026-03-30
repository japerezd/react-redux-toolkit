import { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addMovie } from '../redux/movieSlice';
// use localStorage
export const MovieInput = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [newMovie, setNewMovie] = useState('');
  const dispatch = useDispatch();

  const handleAddMovie = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newMovie) {
      dispatch(addMovie(newMovie));
      setNewMovie('');
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  };

  return (
    <form onSubmit={handleAddMovie}>
      <input
        ref={inputRef}
        value={newMovie}
        type="text"
        onChange={(e) => setNewMovie(e.target.value)}
      />
      <button type="submit">Add Movie</button>
    </form>
  );
};
