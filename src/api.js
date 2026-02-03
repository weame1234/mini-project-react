import axios from 'axios';

const API_BASE = 'https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire';

export default axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});
// Oswald.Osinski65@gmail.com