export function displayMovies(movies) {
    const container = document.querySelector("#movie-container");

    container.innerHTML = "";

    movies.forEach((movie) => {
        const slide = document.createElement("div");
        slide.classList.add("swiper-slide");

        const card = document.createElement("article");
        card.classList.add("movie-card");

        const image = document.createElement("img");
        image.src = movie.poster;
        image.alt = movie.movie;

        const title = document.createElement("h3");
        title.textContent = movie.movie;

        const year = document.createElement("p");
        year.textContent = movie.year;

        card.append(image, title, year);
        slide.append(card);

        container.append(slide);
    });
}