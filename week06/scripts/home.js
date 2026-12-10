const numberOfVisits = localStorage.getItem("visits") ?? 0;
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
  }, 3000); 
});



