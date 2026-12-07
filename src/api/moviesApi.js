import {api} from './api';

export const getMovies = async () => {
  const response = await api.get('/movies');
  return response.data;
};

export const getMovieById = async (id) => {
  const response = await api.get(`/movies?id=eq.${id}`);
  return response.data[0];
}

export const getMoviesByOwner = async (ownerId) => {
  const response = await api.get(`/movies?owner_Id=eq.${ownerId}`);
  return response.data;
}

export const createMovie = async (movie) => {
  const response = await api.post('/movies', movie);
  return response.data;
}

export const updateMovie = async (id, movie) => {
  const response = await api.patch(`/movies?id=eq.${id}`, movie);
  return response.data;
}

export const deleteMovie = async (id) => {
  const response = await api.delete(`/movies?id=eq.${id}`);
  return response.data;
}