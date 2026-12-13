const menuButton = document.querySelector(".menu");
const navigation = document.querySelector("header nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.classList.toggle("show");
  menuButton.setAttribute("aria-label", !isOpen ? "Open navigation menu" : "Close navigation menu");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  navigation.classList.toggle("show", isOpen);
});

let currentLink = document.querySelector(".current");
const newLink = document.querySelectorAll("li a");

const links = [...newLink];

links.forEach(newLink => {
  newLink.addEventListener("click", () => {
  currentLink.classList.remove("current");
  newLink.classList.add("current");

  currentLink = document.querySelector(".current");
  console.log(currentLink);
});
});
