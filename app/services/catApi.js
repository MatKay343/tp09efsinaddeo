import axios from 'axios';

const API_URL = 'https://cataas.com/api/cats';

export async function getCats(limit = 15) {
  const response = await axios.get(API_URL, {
    params: { limit },
    headers: { Accept: 'application/json' },
  });
  return response.data;
}
