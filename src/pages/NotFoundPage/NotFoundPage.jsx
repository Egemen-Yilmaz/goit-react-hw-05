// NotFoundPage bileşeni
// Sayfa bulunamadığında gösterilecek

import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

const NotFoundPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.errorCode}>404</h1>
        <h2 className={styles.title}>🎬 Oops! Page Not Found</h2>
        <p className={styles.message}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className={styles.homeButton}>
          🏠 Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
