import MovieApi from './api/moviesApi/provider.js';
import search from './search.js';

export const moviesContainer = document.querySelector('.movies__row');

const getClassByRating = (rating) => {
  if (rating >= 8) {
    return 'green';
  } else if (rating >= 5) {
    return 'orange'
  }

  return 'red';
};

const getMovies = async () => {
  const movies = await MovieApi.getMovies();

  renderMovies(movies);
};

getMovies();

const createMovie = ({ imgPath, title, description, rating }) => {
  const movieColumn = document.createElement('div');
  movieColumn.classList.add('movies__column');

  const movie = document.createElement('article');
  movie.classList.add('movies__card', 'card-movies');

  const movieImgBlock = document.createElement('div');
  movieImgBlock.classList.add('card-movies__poster', 'ibg');

  const movieImg = document.createElement('img');
  movieImg.src = imgPath ? `https://image.tmdb.org/t/p/w1280${imgPath}` : 'https://image.tmdb.org/t/p/w1280/wwemzKWzjKYJFfCeiB57q3r4Bcm.png';
  movieImg.alt = 'Movie poster';

  const movieInfo = document.createElement('div');
  movieInfo.classList.add('card-movies__info');

  const movieTitle = document.createElement('h2');
  movieTitle.classList.add('card-movies__title');
  movieTitle.textContent = title;

  const movieRating = document.createElement('div');
  movieRating.classList.add('card-movies__rating');

  const movieRatingValue = document.createElement('span');
  const movieRatingValueClassName = getClassByRating(rating);
  movieRatingValue.classList.add(movieRatingValueClassName);
  movieRatingValue.textContent = rating;

  const movieOverview = document.createElement('div');
  movieOverview.classList.add('card-movies__overview', 'overview-card-movies');

  const movieOverviewTitle = document.createElement('h3');
  movieOverviewTitle.classList.add('overview-card-movies__title');
  movieOverviewTitle.textContent = 'Overview';

  const movieOverviewText = document.createElement('p');
  movieOverviewText.classList.add('overview-card-movies__text');
  movieOverviewText.textContent = description;

  movieOverview.append(movieOverviewTitle, movieOverviewText);

  movieRating.append(movieRatingValue);

  movieInfo.append(movieTitle, movieRating);

  movieImgBlock.append(movieImg);

  movie.append(movieImgBlock, movieInfo, movieOverview);

  movieColumn.append(movie);

  return movieColumn;
};

export const renderMovies = (movies) => {
  movies.map((movie) => {
    const movieItem = createMovie(movie);
    moviesContainer.append(movieItem);
  });
};

search();
