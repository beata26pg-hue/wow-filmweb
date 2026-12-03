import './style.css'

const API_URL = "https://owen-wilson-wow-api.onrender.com/wows/random";
const wowCard = document.querySelector("#wow-card");
const btnGenerateWow = document.querySelector("#btn-random");

async function getRandomWow() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    //console.log("data", data);
    const wow = data[0];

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
    const video = document.createElement("video");
    video.src = wow.video["720p"];
    video.controls = true;
    video.poster = wow.poster;

    containerDiv.append(
      title,
      year,
      director,
      quote,
    );


    wowCard.replaceChildren(
      video,
      containerDiv
    );

    console.log(wow.movie);
    console.log(wow.year);
    console.log(wow.director);
    console.log(wow.full_line);
    console.log(wow.video["720p"]);

  } catch (error) {
    console.log("erroe", error);
    wowCard.textContent = "Noe gikk galt!";
  }
}

//Events
btnGenerateWow.addEventListener("click", getRandomWow);
getRandomWow();

