import axios from 'axios';

const defaultBaseUrl = import.meta.env.DEV ? 'http://localhost:3000/api' : '/api';
const baseURL = import.meta.env.VITE_API_BASE_URL ?? defaultBaseUrl;

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
});
