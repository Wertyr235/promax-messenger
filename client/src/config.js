// API Configuration
const isDevelopment = import.meta.env.DEV;

export const API_URL = isDevelopment 
  ? 'http://localhost:3001'
  : window.location.origin;

export const SOCKET_URL = API_URL;

console.log('API URL:', API_URL);
console.log('Socket URL:', SOCKET_URL);
