// MovieDetailsPage bileşeni
// useParams ile movieId alacak
// useLocation ve useRef ile geri dönüş konumunu saklayacak
// useEffect ile film detaylarını çekecek
// State: movie, loading, error
// Cast ve Reviews için NavLink içerecek
// Outlet bileşeni ile nested routes gösterecek

import { useEffect, useState, useRef, Suspense } from 'react';
import { useParams, useLocation, NavLink, Outlet, Link } from 'react-router-dom';
import { getMovieDetails, getImageUrl } from '../../services/tmdb-api.js';
import Loader from '../../components/Loader/Loader.jsx';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage.jsx';
import styles from './MovieDetailsPage.module.css';

const MovieDetailsPage = () => {
    const { movieId } = useParams();
    const location = useLocation();
    const backLinkRef = useRef(location.state || "/movies");

    const [movie, setMovie] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(null);

    useEffect(() => {
        const fetchMovieDetails = async () => {
            setIsLoading(true);
            setIsError(null);
            try {
                const data = await getMovieDetails(movieId);
                setMovie(data);
            } catch {
                setIsError('Failed to load movie details. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchMovieDetails();
    }, [movieId]);
    
    if (isLoading) return <Loader />;
    if (isError) return (
        <div className={styles.container}>
            <ErrorMessage message={isError} />
        </div>
    );
    if (!movie) return null;

    const posterUrl = getImageUrl(movie.poster_path, 'w500') || 'https://via.placeholder.com/500x750?text=No+Image';
    const backdropUrl = getImageUrl(movie.backdrop_path, 'original');

    return (
        <main className={styles.container}>
            <Link to={backLinkRef.current} className={styles.backButton}>
                ← Back to results
            </Link>

            {backdropUrl && (
                <div 
                    className={styles.backdrop} 
                    style={{ backgroundImage: `url(${backdropUrl})` }}
                />
            )}

            <div className={styles.movieDetails}>
                <div className={styles.posterSection}>
                    <img 
                        src={posterUrl} 
                        alt={movie.title}
                        className={styles.poster}
                    />
                </div>

                <div className={styles.infoSection}>
                    <h1 className={styles.title}>
                        {movie.title}
                        {movie.release_date && (
                            <span className={styles.year}>
                                ({new Date(movie.release_date).getFullYear()})
                            </span>
                        )}
                    </h1>

                    <div className={styles.metadata}>
                        <div className={styles.rating}>
                            ⭐ {movie.vote_average.toFixed(1)} / 10
                        </div>
                        {movie.runtime && (
                            <div className={styles.runtime}>
                                🕐 {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}min
                            </div>
                        )}
                        {movie.release_date && (
                            <div className={styles.releaseDate}>
                                📅 {new Date(movie.release_date).toLocaleDateString()}
                            </div>
                        )}
                    </div>

                    {movie.genres && movie.genres.length > 0 && (
                        <div className={styles.genres}>
                            {movie.genres.map(genre => (
                                <span key={genre.id} className={styles.genre}>
                                    {genre.name}
                                </span>
                            ))}
                        </div>
                    )}

                    {movie.tagline && (
                        <p className={styles.tagline}>"{movie.tagline}"</p>
                    )}

                    <div className={styles.overview}>
                        <h3>Overview</h3>
                        <p>{movie.overview || 'No overview available.'}</p>
                    </div>
                </div>
            </div>

            <div className={styles.additionalInfo}>
                <h3 className={styles.sectionTitle}>Additional Information</h3>
                <nav className={styles.tabNav}>
                    <NavLink 
                        to="cast" 
                        className={({ isActive }) => isActive ? styles.tabActive : styles.tab}
                    >
                        👥 Cast
                    </NavLink>
                    <NavLink 
                        to="reviews"
                        className={({ isActive }) => isActive ? styles.tabActive : styles.tab}
                    >
                        💬 Reviews
                    </NavLink>
                </nav>
            </div>
            
            <Suspense fallback={<Loader />}>
                <Outlet />
            </Suspense>
        </main>
    );
};

export default MovieDetailsPage;
