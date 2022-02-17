import MovieApi from './api/moviesApi/provider.js';
import { moviesContainer, renderMovies } from './index.js';

const search = () => {
  const searchForm = document.querySelector('.form-header');
  const searchField = document.querySelector('.form-header__input');

  searchField.focus();

  const searchMovies = async (searchText) => {
    const movies = await MovieApi.searchMovies(searchText);

    return movies;
  };

  const showFoundMovies = async (e) => {
    e.preventDefault();

    const searchText = searchField.value;

    if (searchText.trim()) {
      const movies = await searchMovies(searchText);

      if (movies.length) {
        moviesContainer.innerHTML = '';
        renderMovies(movies);
        searchField.value = '';
      }
    }
  };

  searchForm.addEventListener('submit', showFoundMovies);
};

export default search;
