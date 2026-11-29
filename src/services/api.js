
const API_KEY = import.meta.env.VITE_TMDB_API_KEY?.trim();

const BASE_URL = "https://api.themoviedb.org/3";

console.log("API key loaded:", Boolean(API_KEY));
console.log("API key length:", API_KEY?.length);

const fetchMovies = async (endpoint) => {
    if (!API_KEY) {
        throw new Error("TMDB API key is missing.");
    }

    const url = new URL(`${BASE_URL}${endpoint}`);
    url.searchParams.set("api_key", API_KEY);

    const response = await fetch(url);

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
            errorData.status_message || `API Error: ${response.status}`
        );
    }

    const data = await response.json();

    return data.results || [];
};

export const getPopularMovies = async () => {
    return await fetchMovies("/movie/popular");
};

export const searchMovies = async (query) => {
    return await fetchMovies(
        `/search/movie?query=${encodeURIComponent(query)}`
    );
};
