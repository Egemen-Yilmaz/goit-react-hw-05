// MovieCast bileşeni
// useParams ile movieId alacak
// useEffect ile oyuncu verilerini çekecek
// State: cast, loading, error

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieCast, getImageUrl } from '../../services/tmdb-api.js';
import Loader from '../Loader/Loader.jsx';
import ErrorMessage from '../ErrorMessage/ErrorMessage.jsx';
import styles from './MovieCast.module.css';

const MovieCast = () => {
    const { movieId } = useParams();
    const [cast, setCast] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(null);

    useEffect(() => {
        const fetchCast = async () => {
            setIsLoading(true);
            setIsError(null);
            try {
                const data = await getMovieCast(movieId);
                setCast(data.cast.slice(0, 20)); // İlk 20 oyuncu
            } catch {
                setIsError('Failed to load cast information. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchCast();
    }, [movieId]);

    if (isLoading) return <Loader />;
    if (isError) return <ErrorMessage message={isError} />;
    
    if (cast.length === 0) {
        return (
            <div className={styles.noCast}>
                <p className={styles.noCastIcon}>🎭</p>
                <p className={styles.noCastText}>No cast information available for this movie.</p>
            </div>
        );
    }

    return (
        <div className={styles.castContainer}>
            <ul className={styles.castList}>
                {cast.map(member => (
                    <li key={member.cast_id || member.id} className={styles.castCard}>
                        <div className={styles.imageContainer}>
                            <img 
                                src={getImageUrl(member.profile_path, 'w185') || 'https://via.placeholder.com/185x278?text=No+Image'} 
                                alt={member.name}
                                className={styles.castImage}
                                loading="lazy"
                            />
                        </div>
                        <div className={styles.castInfo}>
                            <h4 className={styles.castName}>{member.name}</h4>
                            <p className={styles.character}>
                                as <span>{member.character || 'Unknown'}</span>
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default MovieCast;
