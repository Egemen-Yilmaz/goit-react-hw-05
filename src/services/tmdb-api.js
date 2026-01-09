// TMDB API servisi
// Burada axios ile API isteklerini yapıyoruz.

import axios from 'axios';

// TMDB API base URL
const BASE_URL = 'https://api.themoviedb.org/3';

// https://www.themoviedb.org/settings/api adresinden
const API_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMjY2YzEwODA4M2RlYTUxYzU1ZWM0OTE4N2YzYjNlMSIsIm5iZiI6MTc2Nzg3Mjc1NS4zODgsInN1YiI6IjY5NWY5OGYzNjZiYjYyZTdlNTg2M2JkMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.MtcySqmq7b1kEzbUAQCtDVtH7WW3oh0maPbqA3_BtGo';

// Development modunda console.error göster
const isDevelopment = import.meta.env.DEV;

// Axios instance oluştur
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${API_TOKEN}`,
  },
});

// Trend filmleri getir
export const getTrendingMovies = async () => {
    try {
        const response = await api.get('/trending/movie/day');
        return response.data;
    } catch (error) {
        if (isDevelopment) {
            console.error('Trend filmler alınamadı:', error);
        }
        throw error;
    }
};

// Film ara
export const searchMovies = async (query) => {
    try {
        const response = await api.get('/search/movie', {
            params: { query, language: 'en-US' },
        });
        return response.data;
    } catch (error) {
        if (isDevelopment) {
            console.error('Film arama başarısız:', error);
        }
        throw error;
    }
};

// Film detaylarını getir
export const getMovieDetails = async (movieId) => {
  try {
    const response = await api.get('/movie/' + movieId);
    return response.data;
  } catch (error) {
    if (isDevelopment) {
        console.error('Film detayları alınamadı:', error);
    }
    throw error;
  }
};

// Film oyuncularını getir
export const getMovieCast = async (movieId) => {
  try {
    const response = await api.get('/movie/' + movieId + '/credits');
    return response.data;
  } catch (error) {
    if (isDevelopment) {
        console.error('Film oyuncuları alınamadı:', error);
    }
    throw error;
  }
};

// Film incelemelerini getir
export const getMovieReviews = async (movieId) => {
  try {
    const response = await api.get('/movie/' + movieId + '/reviews');
    return response.data;
  } catch (error) {
    if (isDevelopment) {
        console.error('Film incelemeleri alınamadı:', error);
    }
    throw error;
  }
};

// Görsel URL'i oluştur
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
