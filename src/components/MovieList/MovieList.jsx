// MovieList bileşeni
// Prop olarak movies dizisi alacak
// Her film için Link bileşeni oluşturacak
// useLocation hook'u kullanacak

import { Link, useLocation } from 'react-router-dom';
import { getImageUrl } from '../../services/tmdb-api.js';
import styles from './MovieList.module.css';

const MovieList = ({ movies }) => {
  const location = useLocation();

  return (
    <ul className={styles.movieList}>
      {movies.map((movie) => (
        <li key={movie.id} className={styles.movieCard}>
          <Link to={`/movies/${movie.id}`} state={location} className={styles.movieLink}>
            <div className={styles.posterContainer}>
              <img 
                src={getImageUrl(movie.poster_path, 'w342') || 'https://via.placeholder.com/342x513?text=No+Image'} 
                alt={movie.title}
                className={styles.poster}
                loading="lazy"
              />
              <div className={styles.rating}>
                ⭐ {movie.vote_average.toFixed(1)}
              </div>
            </div>
            <div className={styles.movieInfo}>
              <h3 className={styles.movieTitle}>{movie.title}</h3>
              <p className={styles.releaseDate}>
                {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default MovieList;
