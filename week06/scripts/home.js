import { actionContent } from "./action.mjs";

// const today = new Date();

// const options = { weekday: "short", day: "numeric", month: "long"};

// const formattedToDay = new Intl.DateTimeFormat("en-NG", options).format(today);

const currencyCardsContainer = document.querySelector(".currency-container");

let numberOfVisits = localStorage.getItem("visits") ?? 0;
const visitMessage = document.querySelector("#visit-message");

visitMessage.innerHTML = `
 <button class="close-btn" popovertarget="visit-message" popovertargetaction="hide">x</button>
 <p></p>`;

const msToDays = 86400000;
const date = Date.now();

const lastVisit = localStorage.getItem("last-visit");

if (lastVisit == null) {
  visitMessage.querySelector("p").textContent =
    "Welcome! Let us know if you have any questions.";
} else {
  const timeDifference = date - Number(lastVisit);
  if (timeDifference < msToDays) {
    visitMessage.querySelector("p").textContent = "Back so soon, Awesome!";
  } else {
    const daysBetweenVisits = Math.floor(timeDifference / msToDays);
    visitMessage.querySelector("p").textContent =
      `You last visited ${daysBetweenVisits} between ${daysBetweenVisits == 1 ? "day" : "days"} ago.`;
  }
}

localStorage.setItem("last-visit", date);

numberOfVisits++;

localStorage.setItem("visits", numberOfVisits);

const loader = document.querySelector(".page-loader");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hide");
    visitMessage.showPopover();
  }, 1700);
});

const actions = document.querySelector(".actions");

const cardContainer = document.querySelector(".company-grid");

cardContainer.addEventListener("click", (e) => {
  const link = e.target.closest("a");

  if (!link) return;

  const actionCard = link.closest(".company-grid div");

  displayActionModal(actionCard);
});

function displayActionModal(card) {
  const action = card.querySelector("h3").textContent;

  actions.innerHTML = `
  <h1>${action}</h1>
  <button id="close-btn" aria-label="Close this Pop up">❌</button>
  ${actionContent[action.toLowerCase().trim()]}
  `;

  actions.showModal();
  actions.querySelector("#close-btn").addEventListener("click", () => {
    actions.close();
  });
}

actions.addEventListener("click", () => {
  actions.close();
});

async function getExchangeRates() {
  try {
    const response = await fetch(
      "https://api.frankfurter.dev/v2/rates?base=USD&quotes=NGN,EUR,GBP,CAD,JPY,AUD,CHF,CNY,INR",
    );
    if (!response.ok) throw new Error(`HTTP: ${response.status}`);

    const rates = await response.json();
    rates.forEach((rate) => {
      displayCurrencyCard(rate);
    });
  } catch (error) {
    console.error("Status error:", error);
    currencyCardsContainer.textContent = "Unable to load currency rates...";
  }
}

function displayCurrencyCard(rate) {
  fetch("data/currency.json")
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP: ${response.status}`);
      return response.json();
    })
    .then((currencies) => {
      const currency = currencies.find((item) => item.code === rate.quote);
      if (!currency) return;

      const card = document.createElement("article");
      card.classList.add("currency-card");

      card.innerHTML = ` <span>${rate.quote}</span>
      <div class="card-symbol">
      <h3>${currency.name}</h3> 
      <img src="images/${currency.flag}" alt="${currency.name} flag" width="70" height="70" loading="lazy">
      </div>
      <strong>${currency.symbol} ${rate.rate}</strong>
      <small>1 ${rate.base} = ${currency.symbol} ${rate.rate.toLocaleString()}</small>
      <p>Latest reference date: ${rate.date}</p>`;

      currencyCardsContainer.appendChild(card);
    })
    .catch((error) => {
      console.error("Status error:", error);
       currencyCardsContainer.innerHTML += `<p>Countries server not responding...</p>`;
    });
}

getExchangeRates();
