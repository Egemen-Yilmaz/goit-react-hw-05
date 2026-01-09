// HomePage bileşeni
// useEffect ile trend filmleri çekecek
// State: movies, loading, error
// MovieList bileşenini kullanacak

import { useEffect, useState } from 'react';
import MovieList from '../../components/MovieList/MovieList.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage.jsx';
import { getTrendingMovies } from '../../services/tmdb-api.js';
import styles from './HomePage.module.css';

const HomePage = () => {
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(null);

    useEffect(() => {
        const fetchMovies = async () => {
            setIsLoading(true);
            setIsError(null);
            try {
                const data = await getTrendingMovies();
                setMovies(data.results);
            } catch {
                setIsError('Failed to fetch trending movies. Please try again later.');
            } finally {
                setIsLoading(false);
            }
        };
        
        fetchMovies();
    }, []);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>🔥 Trending Movies Today</h1>
                <p className={styles.subtitle}>Discover the most popular movies right now</p>
            </div>
            
            {isLoading && <Loader />}
            {isError && <ErrorMessage message={isError} />}
            {!isLoading && !isError && movies.length > 0 && <MovieList movies={movies} />}
            {!isLoading && !isError && movies.length === 0 && (
                <p className={styles.noResults}>No trending movies found.</p>
            )}
        </div>
    );
};

export default HomePage;
