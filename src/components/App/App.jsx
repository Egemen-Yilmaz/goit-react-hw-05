// App bileşeni - Ana uygulama bileşeni
// Burada Route ve Routes yapılandırmasını yapacaksın
// React.lazy ve Suspense kullanarak sayfa bileşenlerini yükleyeceksin
import { Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Navigation from '../Navigation/Navigation.jsx';
import Loader from '../Loader/Loader.jsx';
import styles from './App.module.css';

const HomePage = lazy(() => import('../../pages/HomePage/HomePage.jsx'));
const MoviesPage = lazy(() => import('../../pages/MoviesPage/MoviesPage.jsx'));
const MovieDetailsPage = lazy(() => import('../../pages/MovieDetailsPage/MovieDetailsPage.jsx'));
const NotFoundPage = lazy(() => import('../../pages/NotFoundPage/NotFoundPage.jsx'));

// MovieDetailsPage alt bileşenleri (Cast, Reviews) lazy yüklenebilir
const MovieCast = lazy(() => import('../../components/MovieCast/MovieCast.jsx'));
const MovieReviews = lazy(() => import('../../components/MovieReviews/MovieReviews.jsx'));

const App = () => {
  return (
    <div className={styles.app}>
        <Navigation /> 

        <main className={styles.main}>
          <Suspense fallback={<Loader />}>
              <Routes>
                  <Route path='/' element={<HomePage />} />
                  <Route path='/movies' element={<MoviesPage />} />
                  
                  <Route path='/movies/:movieId' element={<MovieDetailsPage />} >
                      <Route path='cast' element={<MovieCast />} />
                      <Route path='reviews' element={<MovieReviews />} />
                  </Route>

                  <Route path='*' element={<NotFoundPage />} />
              </Routes>
          </Suspense>
        </main>
    </div>
  );
};

export default App;
