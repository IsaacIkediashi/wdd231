const currencyCardsContainer = document.querySelector(".currency-container");
const filterButtons = document.querySelectorAll("#rates button");

const totalCards = document.querySelector(".card-total");

const continentButtons = [...filterButtons];





let rates = [];
let currencies = [];

continentButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const currenciesList = button.dataset.name == "All" ? currencies : currencies.filter(
    (currency) => currency.continent === button.dataset.name); 

    totalCards.textContent = `${currenciesList.reduce(count => count + 1, 0)}`;
    
    currencyCardsContainer.innerHTML = "";
    rates.forEach((rate) => {
      displayCurrencyCard(rate, currenciesList);
    });

  });
});

async function getExchangeRates() {
  try {
    const response = await fetch(
      "https://api.frankfurter.dev/v2/rates?base=USD&quotes=NGN,EUR,GBP,CAD,JPY,AUD,CHF,CNY,INR",
    );
    if (!response.ok) throw new Error(`HTTP: ${response.status}`);

    rates = await response.json();

    currencies = await getCurrencies();

        totalCards.textContent = `${currencies.reduce(count => count + 1, 0)}`;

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

  card.innerHTML = ` <span>${rate.quote}</span>
      <div class="card-symbol">
      <h3>${currency.name}</h3> 
      <img src="images/${currency.flag}" alt="${currency.name} flag" width="70" height="70" loading="lazy">
      </div>
      <strong>${currency.symbol} ${rate.rate}</strong>
      <small>1 ${rate.base} = ${currency.symbol} ${rate.rate.toLocaleString()}</small>
      <p>Latest reference date: ${rate.date}</p>`;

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


