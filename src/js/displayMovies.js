export function displayMovies(movies) {
    const container = document.querySelector(".swiper-wrapper");

    container.innerHTML = "";

    movies.forEach((movie) => {
        const slide = document.createElement("div");
        slide.classList.add("swiper-slide");

        const image = document.createElement("img");
        image.src = movie.poster;
        image.alt = movie.movie;

        slide.append(image);

        container.append(slide);
    });
}