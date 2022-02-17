import { MovieItem } from '../../../common/entities/movieEntities.js';

const converter = ({ results }) => results.map((movie) => new MovieItem({
  imgPath: movie.backdrop_path || movie.poster.path,
  title: movie.title,
  description: movie.overview,
  rating: movie.vote_average,
}));

export default converter;
