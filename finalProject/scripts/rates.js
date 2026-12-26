const currencyCardsContainer = document.querySelector(".currency-container");
const aboutCards = document.querySelector(".about-cards");
const showCalculator = document.querySelector("#calculator");

const category = document.querySelector(".category");
const categoryFilter = document.querySelector("#category-filter");

const totalCards = document.querySelector(".card-total");

const elements = [aboutCards, categoryFilter];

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
          <button data-name="Estimations" class="calculator">Currency Calculator</button>
        </div>`;

category.addEventListener("click", () => {
  categoryFilter.showPopover();
});

elements.forEach((element) => {
  element.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button || !button.dataset.name) return;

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
  } else if(button.dataset.name == "Estimations"){
     showCalculator.showPopover();
  } else {
    const currenciesList =
      button.dataset.name == "All"
        ? currencies
        : currencies.filter(
            (currency) => currency.continent === button.dataset.name,
          );

    totalCards.textContent = `${currenciesList.reduce((count) => count + 1, 0)}`;

    currencyCardsContainer.innerHTML = "";

    rates.forEach((rate) => {
      displayCurrencyCard(rate, currenciesList);
    });
  }
});
})


let rates = [];
let currencies = [];
let favoritesList = JSON.parse(localStorage.getItem("favorite-list")) ?? [];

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
    localStorage.setItem("favorite-list", JSON.stringify(favoritesList));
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

    try {
      currencies = await getCurrencies();
    } catch (error) {
      currencyCardsContainer.innerHTML = `<p>Countries server not responding...</p>`;
    }

    totalCards.textContent = `${currencies.reduce((count) => count + 1, 0)}`;

    aboutCards.style.display = "block";

    createCalculator();

    rates.forEach((rate) => {
      displayCurrencyCard(rate, currencies);
    });
  } catch (error) {
    console.error("Status error:", error);
    currencyCardsContainer.textContent = "Unable to load currency rates...";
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

  if (favoritesList.some((favorite) => favorite.code === currency.code)) {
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
      throw error;
    });
}

getExchangeRates();

function options() {
  let currenciesOption = "";
  currencies.forEach((currency) => {
    currenciesOption += `<option value="${currency.name}">${currency.country}</option>`;
  });
  return currenciesOption;
}

function createCalculator() {
  showCalculator.innerHTML = `<div>
<label> Select a pair currency:
<select id="currency-second">${options()}</select>
</label>
<div class="calculated-result"></div>
<label> Select a base currency: <select id="currency-first">${options()}</select>
</label>
  <label for="currency-input">
  </label>
  <input type="number" id="currency-input">
</div>`;

  calculateCurrency();
}

function calculateCurrency() {
  const result = showCalculator.querySelector(".calculated-result");
  const primaryCurrency = showCalculator.querySelector("#currency-first");
  const secondaryCurrency = showCalculator.querySelector("#currency-second");

  const currencyInput = showCalculator.querySelector("#currency-input");

  function convert() {
    if (!currencyInput.value) {
      result.textContent = "";
      return;
    }
    const baseCurrency = currencies.find(
      (item) => item.name === primaryCurrency.value,
    );
    const secondCurrency = currencies.find(
      (item) => item.name === secondaryCurrency.value,
    );

    const baseRate =
      baseCurrency.code == "USD"
        ? 1
        : rates.find((rate) => rate.quote === baseCurrency.code)?.rate;
    const secondRate =
      secondCurrency.code == "USD"
        ? 1
        : rates.find((rate) => rate.quote === secondCurrency.code)?.rate;

    if (!baseRate || !secondRate) return;

    const resultAmount = (Number(currencyInput.value) * secondRate) / baseRate;
    result.textContent =` ${secondCurrency.symbol} ${resultAmount.toLocaleString()}`;
  }

  currencyInput.addEventListener("input", convert);
  primaryCurrency.addEventListener("change", convert);
  secondaryCurrency.addEventListener("change", convert);
}
