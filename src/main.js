
import './css/style.css';

import {
    getRandomWow,
    getMovies,
    getMovieData
} from "./js/api.js";

import { displayMovies } from './js/displayMovies.js';
import { displayWow } from './js/displayWow.js';
import { initMovieSwiper } from './js/movieSwiper.js';

// Elements
const btnGenerateWow = document.querySelector("#btn-random");

// Random Wow
async function handleRandomWow() {
    try {
        const wow = await getRandomWow();
        displayWow(wow);

    } catch (error) {
        console.error("Random Wow error:", error);
    }
}

// All movies
async function loadMovies() {
    try {
        const movies = await getMovies();

        const results = await Promise.allSettled(
            movies.map(movie => getMovieData(movie))
        );

        const movieData = results
            .filter(result => result.status === "fulfilled")
            .map(result => result.value);

        displayMovies(movieData);
        initMovieSwiper();

    } catch (error) {
        console.error("Get movies error:", error);
    }
}

// Events
btnGenerateWow.addEventListener("click", handleRandomWow);


handleRandomWow();
loadMovies();
