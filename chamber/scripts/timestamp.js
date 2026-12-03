const timeStamp = document.querySelector("#timestamp");
const form = document.querySelector("form");

timeStamp.value = new Date().toISOString();


form.addEventListener("submit", (event) => {
 event.preventDefault();
})