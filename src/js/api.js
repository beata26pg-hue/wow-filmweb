
const API_URL = "https://owen-wilson-wow-api.onrender.com/wows";

async function fetchData(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
}

// Get random Wow
export async function getRandomWow() {
    const data = await fetchData(`${API_URL}/random`);
    console.log("Random API data:", data);
    return data[0];
}

// Get all movie titles
export async function getMovies() {
    return fetchData(`${API_URL}/movies`);
}

// Get data for one movie
export async function getMovieData(movie) {
    const data = await fetchData(
        `${API_URL}/random?movie=${encodeURIComponent(movie)}`
    );

    return data[0];
}
