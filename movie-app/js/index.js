import MovieApi from './api/moviesApi/provider.js';

MovieApi.getMovies()
  .then((movies) => console.log(movies));