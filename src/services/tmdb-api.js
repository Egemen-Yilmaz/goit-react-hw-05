// TMDB API servisi
// Burada axios ile API isteklerini yapacaksın

import axios from 'axios';

// TMDB API base URL
const BASE_URL = 'https://api.themoviedb.org/3';

// API token - Kendi tokenini buraya ekleyeceksin
// https://www.themoviedb.org/settings/api adresinden alabilirsin
const API_TOKEN = 'BURAYA_KENDI_API_TOKEN_INI_EKLE';

// Axios instance oluştur
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${API_TOKEN}`,
  },
});

// Trend filmleri getir
export const getTrendingMovies = async () => {
  // Burada API isteğini yapacaksın
  // Endpoint: /trending/movie/day
};

// Film ara
export const searchMovies = async (query) => {
  // Burada API isteğini yapacaksın
  // Endpoint: /search/movie
  // Query parametresi: query
};

// Film detaylarını getir
export const getMovieDetails = async (movieId) => {
  // Burada API isteğini yapacaksın
  // Endpoint: /movie/{movieId}
};

// Film oyuncularını getir
export const getMovieCast = async (movieId) => {
  // Burada API isteğini yapacaksın
  // Endpoint: /movie/{movieId}/credits
};

// Film incelemelerini getir
export const getMovieReviews = async (movieId) => {
  // Burada API isteğini yapacaksın
  // Endpoint: /movie/{movieId}/reviews
};

// Görsel URL'i oluştur
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
