const timeStamp = document.querySelector("#timestamp");
const form = document.querySelector("form");

timeStamp.value = newDate().toISOString();

if(!form){
 return;
}

form.addEventListener("submit", (event) => {
 event.preventDefault();
})