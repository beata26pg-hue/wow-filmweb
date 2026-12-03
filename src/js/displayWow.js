export function displayWow(wow) {
    const wowCard = document.querySelector("#wow-card");
    //HTML
    const containerDiv = document.createElement("div")
    const title = document.createElement("h2");
    title.textContent = wow.movie;

    const year = document.createElement("p");
    year.textContent = `År: ${wow.year}`;

    const director = document.createElement("p");
    director.textContent = `Regissør: ${wow.director}`;

    const quote = document.createElement("p");
    quote.textContent = wow.full_line;

    //video
    const videoWrapper = document.createElement("div");
    videoWrapper.classList.add("video-wrapper");
    const video = document.createElement("video");
    video.src = wow.video["720p"];
    video.controls = true;
    video.poster = wow.poster;

    videoWrapper.append(video);
    containerDiv.append(
        title,
        year,
        director,
        quote,
    );


    wowCard.replaceChildren(
        videoWrapper,
        containerDiv
    );

    console.log(wow.movie);
    console.log(wow.year);
    console.log(wow.director);
    console.log(wow.full_line);
    console.log(wow.video["720p"]);

}