
import { places } from "../data/places.mjs";

const msToDays = 86400000;
const date = Date.now();

const visitMessage = document.querySelector("#visit-message");

visitMessage.innerHTML = `
  <button class="close-btn" popovertarget="visit-message" popovertargetaction="hide">×</button>
  <h2></h2>
`;

const lastVisit = localStorage.getItem("lastVisit");

if (lastVisit === null) {
  visitMessage.querySelector("h2").textContent =
    "Welcome! Let us know if you have any questions.";
} else {
  const timeDifference = date - Number(lastVisit);

  if (timeDifference < msToDays) {
    visitMessage.querySelector("h2").textContent =
      "Back so soon! Awesome!";
  } else {
    const daysBetweenVisits = Math.floor(timeDifference / msToDays);

    visitMessage.querySelector("h2").textContent =
      `You last visited ${daysBetweenVisits} ${
        daysBetweenVisits === 1 ? "day" : "days"
      } ago.`;
  }
}

localStorage.setItem("lastVisit", date);

visitMessage.showPopover();

// VISIT COUNTER

let visits = Number(localStorage.getItem("visits-ls") ?? 0);

const today = new Date();

const options = {
  weekday: "short",
  month: "long",
  day: "numeric"
};

const formattedDay = new Intl.DateTimeFormat("en-NG", options).format(today);

visits++;

localStorage.setItem(
  "visits-ls",
  `${visits} recent visit: ${formattedDay}`
);

// DISPLAY PLACES

const cardsContainer = document.querySelector(".cards-container");

function displayCards(object) {
  const card = document.createElement("article");
  card.classList.add("card");

  card.innerHTML = `
    <h2>${object.name}</h2>
    <figure>
      <img
        src="images/${object.photo_link}"
        alt="${object.name}"
        loading="lazy"
      >
    </figure>
    <address>${object.address}</address>
    <p>${object.description}</p>
    <button type="button">Learn More</button>
  `;

  cardsContainer.appendChild(card);
}

places.forEach((place) => {
  displayCards(place);
});
