
const API_KEY = "49d57e9e0b0528ab764052d88d3fa97d";
const CITY = "Lagos";
const COUNTRY = "NG";

const currentWeather = document.querySelector("#weather-current");
const forecastWeather = document.querySelector("#weather-forecast");

async function getWeather() {
  if (!currentWeather || !forecastWeather) return;

  const url = `https://api.openweathermap.org/data/2.5/`;
  const query = `?q=${CITY},${COUNTRY}&units=metric&appid=${API_KEY}`;

  try {
    const currentResponse = await fetch(`${url}weather${query}`);
    const forecastResponse = await fetch(`${url}forecast${query}`);

    if (!currentResponse.ok || !forecastResponse.ok) {
      throw new Error("Unable to get weather data");
    }

    const current = await currentResponse.json();
    const forecast = await forecastResponse.json();

    currentWeather.innerHTML = `
      <img src="https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png"
        alt="${current.weather[0].description}" width="90" height="90">
      <div>
        <p class="current-temperature">${Math.round(current.main.temp)}°C</p>
        <p>${current.weather[0].description}</p>
        <p>Feels like ${Math.round(current.main.feels_like)}°C</p>
      </div>
    `;

    forecastWeather.innerHTML = "";

    const days = {};

    forecast.list.forEach((item) => {
      const date = item.dt_txt.split(" ")[0];

      if (!days[date]) {
        days[date] = [];
      }

      days[date].push(item);
    });

    const forecastDays = Object.values(days).slice(1, 4);

    forecastDays.forEach((readings) => {
      const midday = readings.find((item) =>
        item.dt_txt.includes("12:00:00")
      ) || readings[0];

      const dayName = new Intl.DateTimeFormat("en-NG", {
        weekday: "short"
      }).format(new Date(`${midday.dt_txt.split(" ")[0]}T12:00:00`));

      const card = document.createElement("article");
      card.className = "forecast-card";

      card.innerHTML = `
        <h4>${dayName}</h4>
        <img src="https://openweathermap.org/img/wn/${midday.weather[0].icon}.png"
          alt="${midday.weather[0].description}" width="50" height="50">
        <p class="forecast-temperature">${Math.round(midday.main.temp)}°C</p>
        <p>${midday.weather[0].description}</p>
      `;

      forecastWeather.append(card);
    });

  } catch (error) {
    currentWeather.textContent = "Weather information is unavailable.";
    forecastWeather.textContent = "Forecast could not be loaded.";
    console.error(error);
  }
}

getWeather();
