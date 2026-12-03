export function displayMovies(movies, onMovieClick) {
    const container = document.querySelector(".swiper-wrapper");

    container.innerHTML = "";

    movies.forEach((movie) => {
        const slide = document.createElement("div");
        slide.classList.add("swiper-slide");

        const image = document.createElement("img");
        image.src = movie.poster;
        image.alt = movie.movie;

        image.addEventListener("click", () => {
            onMovieClick(movie.movie);
        });

        slide.append(image);
        container.append(slide);
    });
}