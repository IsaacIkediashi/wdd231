const currencyCardsContainer = document.querySelector(".currency-container");

async function getExchangeRates() {
  try {
    const response = await fetch(
      "https://api.frankfurter.dev/v2/rates?base=USD&quotes=NGN,EUR,GBP,CAD,JPY,AUD,CHF,CNY,INR",
    );
    if (!response.ok) throw new Error(`HTTP: ${response.status}`);

    const rates = await response.json();
    const currencies =  await getCurrencies();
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
