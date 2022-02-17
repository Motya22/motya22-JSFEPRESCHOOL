import converter from './converter.js';

class MoviesApi {
  constructor({ baseUrl, token }) {
    this.baseUrl = baseUrl;
    this.token = token;
  }

  fetchApi(url) {
    return new Promise((resolve, reject) => {
      fetch(url)
        .then((response) => {
          if (response.status < 400) {
            return response.json();
          }

          throw response;
        })
        .then((responseData) => resolve(converter(responseData)))
        .catch((response) => response.json().then((error) => reject(error)));
    });
  }

  getMovies() {
    const fullUrl = `${this.baseUrl}/3/discover/movie?sort_by=popularity.desc&api_key=${this.token}`;

    return this.fetchApi(fullUrl);
  }

  searchMovies(searchText = '') {
    const fullUrl = `${this.baseUrl}/3/search/movie?query=${searchText}&api_key=${this.token}`;

    return this.fetchApi(fullUrl);
  }
}

export default new MoviesApi({
  baseUrl: 'https://api.themoviedb.org',
  token: '2be8d3c771198706b034653acfa60fdf',
});
