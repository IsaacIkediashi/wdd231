const currencyCardsContainer = document.querySelector(".currency-container");
const filterButtons = document.querySelectorAll(".filter-buttons button");
const aboutCards = document.querySelector(".about-cards");

const category = document.querySelector(".category");
const categoryFilter = document.querySelector("#category-filter");

const totalCards = document.querySelector(".card-total");


document.addEventListener("click", (e) => {
  if (!categoryFilter.contains(e.target) && !category.contains(e.target)) {
    categoryFilter.hidePopover();
  }
});

categoryFilter.innerHTML = `<div class="filterpop-buttons">
          <button data-name="All">All</button><button data-name="Africa">Africa</button>
          <button data-name="Europe">Europe</button>
          <button data-name="Asia">Asia</button>
          <button data-name="Oceania">Oceania</button>
          <button id="favorites-btn" data-name="Favorites">Favorites</button>
        </div>`;

category.addEventListener("click", () => {
  categoryFilter.showPopover();
});

categoryFilter.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;

  if (button.dataset.name == "Favorites") {
    const favoriteCount = favoritesList.length;
    totalCards.textContent = `${favoriteCount}`;
    currencyCardsContainer.innerHTML = "";
    if (favoriteCount == 0) {
      currencyCardsContainer.innerHTML = `<p class="unsaved-msg">No saved favorites</p>`;
    } else {
      rates.forEach((rate) => {
        displayCurrencyCard(rate, favoritesList);
      });
    }
  } else {
    buttonAddListener(button);
  }
});

function buttonAddListener(button) {
  button.addEventListener("click", () => {
    const currenciesList =
      button.dataset.name == "All"
        ? currencies
        : currencies.filter(
            (currency) => currency.continent === button.dataset.name,
          );

    totalCards.textContent = `${currenciesList.reduce((count) => count + 1, 0)}`;

    currencyCardsContainer.innerHTML = "";
    if (button.dataset.name == "Favorites") {
      const favoriteCount = favoritesList.length;
      totalCards.textContent = `${favoriteCount}`;
      currencyCardsContainer.innerHTML = "";
      if (favoriteCount == 0) {
        currencyCardsContainer.innerHTML = `<p class="unsaved-msg">No saved favorites</p>`;
      } else {
        rates.forEach((rate) => {
          displayCurrencyCard(rate, favoritesList);
        });
      }
    } else {
      rates.forEach((rate) => {
        displayCurrencyCard(rate, currenciesList);
      });
    }
  });
}

let rates = [];
let currencies = [];
let favoritesList = [];

const continentButtons = [...filterButtons];

continentButtons.forEach((button) => {
  buttonAddListener(button);
});

currencyCardsContainer.addEventListener("click", (e) => {
  const clicked = e.target;
  if (clicked.closest(".fav-btn")) {
    const favoriteCard = clicked.closest(".currency-card");

    clicked.textContent = "♥";

    const currencyName = favoriteCard.querySelector("h3").textContent;

    const currency = currencies.find(
      (currency) => currency.name == currencyName,
    );

    const alreadySaved = favoritesList.some(
      (favorite) => favorite.name == currency.name,
    );

    if (alreadySaved) {
      favoritesList = favoritesList.filter(
        (favorite) => currency.code != favorite.code,
      );
      clicked.textContent = "♡";
    } else {
      favoritesList.push(currency);
    }
  } else {
    return;
  }
});



async function getExchangeRates() {
  try {
    const response = await fetch(
      "https://api.frankfurter.dev/v2/rates?base=USD&quotes=NGN,EUR,GBP,CAD,JPY,AUD,CHF,CNY,INR",
    );
    if (!response.ok) throw new Error(`HTTP: ${response.status}`);

    rates = await response.json();

    currencies = await getCurrencies();

    totalCards.textContent = `${currencies.reduce((count) => count + 1, 0)}`;

    aboutCards.style.display = "block";

    rates.forEach((rate) => {
      displayCurrencyCard(rate, currencies);
    });
  } catch (error) {
    console.error("Status error:", error);
    currencyCardsContainer.textContent = "Unable to load currency rates...";
    aboutCards.style.display = "none";
  }
}

function displayCurrencyCard(rate, currencies) {
  const currency = currencies.find((item) => item.code === rate.quote);
  if (!currency) return;

  const card = document.createElement("article");
  card.classList.add("currency-card");

  card.innerHTML = `<span>${rate.quote}</span>
      <div class="card-symbol">
      <h3>${currency.name}</h3> 
      <img src="images/${currency.flag}" alt="${currency.name} flag" width="70" height="70" loading="lazy">
      </div>
      <strong>${currency.symbol} ${rate.rate}</strong>
      <small>1 ${rate.base} = ${currency.symbol} ${rate.rate.toLocaleString()}</small>
      <p>Latest reference date: ${rate.date}</p>
      <button class="fav-btn"></button>`;

  if (favoritesList.includes(currency)) {
    card.querySelector(".fav-btn").textContent = "♥";
  } else {
    card.querySelector(".fav-btn").textContent = "♡";
  }

  currencyCardsContainer.appendChild(card);
}

function getCurrencies() {
  return fetch("data/currency.json")
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP: ${response.status}`);
      return response.json();
    })
    .catch((error) => {
      console.error("Status error:", error);
      currencyCardsContainer.innerHTML += `<p>Countries server not responding...</p>`;
    });
}

getExchangeRates();
