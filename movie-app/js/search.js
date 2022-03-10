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
      try {
        const movies = await searchMovies(searchText);

        if (movies.length) {
          moviesContainer.innerHTML = '';
          renderMovies(movies);
        } else {
          moviesContainer.innerHTML = '<div style="margin: 0 auto;">Nothing was found for your query.</div>';
        }
      } catch (error) {
        moviesContainer.innerHTML = `<div style="margin: 0 auto;">${error.status_message}</div>`;
      }
    }
  };

  searchForm.addEventListener('submit', showFoundMovies);
};

export default search;
