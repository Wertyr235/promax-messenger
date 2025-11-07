// API Configuration
// ВАЖНО: Измените этот URL на ваш ngrok URL или адрес сервера
const SERVER_URL = 'http://localhost:3001'; // Замените на ваш URL

const isDevelopment = import.meta.env.DEV;

export const API_URL = SERVER_URL;
export const SOCKET_URL = SERVER_URL;

console.log('Подключение к серверу:', API_URL);
