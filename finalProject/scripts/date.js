const showYear = document.querySelector(".current-year");

const currentTime = new Date();

showYear.textContent = `${currentTime.getFullYear()}`;