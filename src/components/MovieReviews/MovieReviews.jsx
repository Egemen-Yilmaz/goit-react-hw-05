// MovieReviews bileşeni
// useParams ile movieId alacak
// useEffect ile inceleme verilerini çekecek
// State: reviews, loading, error
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieReviews } from '../../services/tmdb-api.js';
import Loader from '../Loader/Loader.jsx';
import ErrorMessage from '../ErrorMessage/ErrorMessage.jsx';
import styles from './MovieReviews.module.css';

const MovieReviews = () => {
    const { movieId } = useParams();
    const [reviews, setReviews] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(null);
    const [expandedReviews, setExpandedReviews] = useState(new Set());

    useEffect(() => {
        const fetchReviews = async () => {
            setIsLoading(true);
            setIsError(null);
            try {
                const data = await getMovieReviews(movieId);
                setReviews(data.results);
            } catch {
                setIsError('Failed to load reviews. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchReviews();
    }, [movieId]);

    const toggleReview = (reviewId) => {
        setExpandedReviews(prev => {
            const newSet = new Set(prev);
            if (newSet.has(reviewId)) {
                newSet.delete(reviewId);
            } else {
                newSet.add(reviewId);
            }
            return newSet;
        });
    };

    if (isLoading) return <Loader />;
    if (isError) return <ErrorMessage message={isError} />;
    
    if (reviews.length === 0) {
        return (
            <div className={styles.noReviews}>
                <p className={styles.noReviewsIcon}>💬</p>
                <p className={styles.noReviewsText}>No reviews available for this movie yet.</p>
            </div>
        );
    }

    return (
        <div className={styles.reviewsContainer}>
            <ul className={styles.reviewsList}>
                {reviews.map(review => {
                    const isExpanded = expandedReviews.has(review.id);
                    const shouldTruncate = review.content.length > 500;
                    const displayContent = isExpanded || !shouldTruncate 
                        ? review.content 
                        : review.content.slice(0, 500) + '...';

                    return (
                        <li key={review.id} className={styles.reviewCard}>
                            <div className={styles.reviewHeader}>
                                <div className={styles.authorInfo}>
                                    <h4 className={styles.authorName}>
                                        👤 {review.author}
                                    </h4>
                                    {review.author_details?.rating && (
                                        <div className={styles.rating}>
                                            ⭐ {review.author_details.rating}/10
                                        </div>
                                    )}
                                </div>
                                <time className={styles.reviewDate}>
                                    {new Date(review.created_at).toLocaleDateString()}
                                </time>
                            </div>
                            
                            <p className={styles.reviewContent}>{displayContent}</p>
                            
                            {shouldTruncate && (
                                <button 
                                    onClick={() => toggleReview(review.id)}
                                    className={styles.readMoreButton}
                                >
                                    {isExpanded ? 'Show Less ▲' : 'Read More ▼'}
                                </button>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default MovieReviews;
