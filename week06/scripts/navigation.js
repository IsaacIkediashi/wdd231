const menuButton = document.querySelector(".menu");
const navigation = document.querySelector("header nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.classList.toggle("show");
  menuButton.setAttribute("aria-label", !isOpen ? "Open navigation menu" : "Close navigation menu");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  navigation.classList.toggle("show", isOpen);
});