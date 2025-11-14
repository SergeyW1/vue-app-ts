import axios from 'axios';

export const API_ROUTES = {
  profile: '/profile',
  cards: '/cards',
  categories: '/categories',
};

export const http = axios.create({
  baseURL: 'http://localhost:3005',
  timeout: 10000,
});
