import { actionContent } from "./action.mjs";

// const today = new Date();

// const options = { weekday: "short", day: "numeric", month: "long"};

// const formattedToDay = new Intl.DateTimeFormat("en-NG", options).format(today);

let numberOfVisits = localStorage.getItem("visits") ?? 0;
const visitMessage = document.querySelector("#visit-message");

visitMessage.innerHTML = `
 <button class="close-btn" popovertarget="visit-message" popovertargetaction="hide">x</button>
 <p class ="welcome-msg"></p>`;

const msToDays = 86400000;
const date = Date.now();

const lastVisit = localStorage.getItem("last-visit");

if (lastVisit == null) {
  visitMessage.querySelector(".welcome-msg").textContent =
    "Welcome! Let us know if you have any questions.";
} else {
  const timeDifference = date - Number(lastVisit);
  if (timeDifference < msToDays) {
    visitMessage.querySelector(".welcome-msg").textContent = "Back so soon, Awesome!";
  } else {
    const daysBetweenVisits = Math.floor(timeDifference / msToDays);
    visitMessage.querySelector(".welcome-msg").textContent =
      `You last visited ${daysBetweenVisits} ${daysBetweenVisits == 1 ? "day" : "days"} ago.`;
  }
}

localStorage.setItem("last-visit", date);

numberOfVisits++;

localStorage.setItem("visits", numberOfVisits);

const loader = document.querySelector(".page-loader");

const nav = performance.getEntriesByType("navigation")[0];
const isReload = nav && nav.type === "reload";

const visited = sessionStorage.getItem("visited");
const fromMySite = document.referrer.startsWith(location.origin);



const showLoader = isReload || (!visited && !fromMySite);

sessionStorage.setItem("visited", "yes");
function load(){
  loader.style.display = "block";
  if(showLoader){
    window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    loader.classList.add("hide");
  }, 1500);
  setTimeout(() => {
    visitMessage.showPopover();
  }, 3000);
});
  }else{
    loader.style.display = "none";
  }
  
}

load();



const actions = document.querySelector(".actions");

const cardContainer = document.querySelector(".company-grid");

cardContainer.addEventListener("click", (e) => {
  const link = e.target.closest("a");

  if (!link) return;

  const actionCard = link.closest(".company-grid div");

  displayActionModal(actionCard);
});

function displayActionModal(card) {
  const title = card.querySelector("h3").textContent;
  const action = card.dataset.action.toLowerCase().trim();

  actions.innerHTML = `
  <h1>${title}</h1>
  <button id="close-btn" aria-label="Close this Pop up">❌</button>
  ${actionContent[action]}
  `;

  actions.showModal();
  actions.querySelector("#close-btn").addEventListener("click", () => {
    actions.close();
  });
}

actions.addEventListener("click", (e) => {
  if (e.target == actions){
      actions.close();
  }
});
