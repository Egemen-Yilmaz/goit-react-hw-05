// MoviesPage bileşeni
// useSearchParams ile arama parametrelerini yönetecek
// useEffect ile film araması yapacak
// State: movies, loading, error
// Arama formu içerecek
// MovieList bileşenini kullanacak
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../../services/tmdb-api.js';
import MovieList from '../../components/MovieList/MovieList.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage.jsx';
import styles from './MoviesPage.module.css';

const MoviesPage = () => {
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('query') || '';

    useEffect(() => {
        if (query === '') {
            setMovies([]);
            return;
        }

        const fetchMovies = async () => {
            setIsLoading(true);
            setIsError(null);
            try {
                const data = await searchMovies(query);
                setMovies(data.results);
            } catch {
                setIsError('Failed to search movies. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchMovies();
    }, [query]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        const searchQuery = form.elements.query.value.trim();
        
        if (searchQuery === '') {
            setSearchParams({});
            setMovies([]);
            return;
        }
        
        setSearchParams({ query: searchQuery });
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>🔍 Search Movies</h1>
                <p className={styles.subtitle}>Find your favorite movies</p>
            </div>

            <form onSubmit={handleSubmit} className={styles.searchForm}>
                <div className={styles.searchInputWrapper}>
                    <input 
                        type="text" 
                        name="query" 
                        placeholder="Search for movies..." 
                        defaultValue={query}
                        className={styles.searchInput}
                        autoComplete="off"
                    />
                    <button type="submit" className={styles.searchButton}>
                        🔎 Search
                    </button>
                </div>
            </form>

            {isLoading && <Loader />}
            {isError && <ErrorMessage message={isError} />}
            
            {!isLoading && !isError && query && movies.length === 0 && (
                <div className={styles.noResults}>
                    <p className={styles.noResultsIcon}>🎬</p>
                    <h3 className={styles.noResultsTitle}>No movies found</h3>
                    <p className={styles.noResultsText}>
                        We couldn't find any movies matching "{query}". Try a different search term.
                    </p>
                </div>
            )}
            
            {!isLoading && !isError && movies.length > 0 && (
                <>
                    <p className={styles.resultsCount}>
                        Found {movies.length} movie{movies.length !== 1 ? 's' : ''} for "{query}"
                    </p>
                    <MovieList movies={movies} />
                </>
            )}
            
            {!query && !isLoading && (
                <div className={styles.emptyState}>
                    <p className={styles.emptyStateIcon}>🎥</p>
                    <p className={styles.emptyStateText}>Start searching for movies using the search bar above</p>
                </div>
            )}
        </div>
    );
};

export default MoviesPage;
