// services/apiClient.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://698607766964f10bf25548e3.mockapi.io/', // The base URL for all requests made with this instance
  timeout: 5000, // Request timeout in milliseconds
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;
