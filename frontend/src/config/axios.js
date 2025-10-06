// Dentro do novo arquivo: src/config/axios.js

import axios from 'axios';

// Define o header de autorização padrão para todas as requisições
axios.defaults.headers.common['Authorization'] = "bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MSwibmFtZSI6Ik1hcmNlbG8gQWx2ZXMgRmFyaWFzIiwiZW1haWwiOiJtbGppbmZvcm1hdGljYUBnbWFpbC5jb20iLCJhZG1pbiI6dHJ1ZSwiaWF0IjoxNzU5NzExMTE2LCJleHAiOjE3NTk5NzAzMTZ9.pA5oVSBHc1zQTBCv-EF_0IOnKvtfH0UgrmlWbKwZjrE";

// Você também pode definir uma baseURL aqui, se quiser, para não precisar digitar
// o endereço completo em cada requisição.
// axios.defaults.baseURL = 'http://localhost:3000';