const API_KEY = "f67af933497c9577c3bb8092f1b6ff4b";
const BASE_URL = "https://api.themoviedb.org/3/";
export const trendings = async () => {
  const response = await fetch(
    `${BASE_URL}trending/movie/day?api_key=${API_KEY}`,
  );
  const data = await response.json();
  return data.results;
};
export const SearchMovies = async (query: string) => {
  const response = await fetch(
    `${BASE_URL}search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)} `,
  );
  const data = await response.json();
  return data.results;
};
