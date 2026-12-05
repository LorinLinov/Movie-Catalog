import React, { createContext, useContext, useState } from 'react';
import { INITIAL_MOVIES } from '../data/movies';

const MoviesContext = createContext(null);

export function MoviesProvider({ children }) {
  const [movies, setMovies] = useState(INITIAL_MOVIES);

  const addMovie = (movie) => {
    const newMovie = { ...movie, id: Date.now().toString() };
    setMovies((prev) => [newMovie, ...prev]);
  };

  const updateMovie = (id, updatedData) => {
    setMovies((prev) => prev.map((m) => (m.id === id ? { ...m, ...updatedData } : m)));
  };

  const deleteMovie = (id) => {
    setMovies((prev) => prev.filter((m) => m.id !== id));
  };

  const getMovieById = (id) => movies.find((m) => m.id === id);

  return (
    <MoviesContext.Provider value={{ movies, addMovie, updateMovie, deleteMovie, getMovieById }}>
      {children}
    </MoviesContext.Provider>
  );
}

export const useMovies = () => useContext(MoviesContext);
