const navigation = document.querySelector(".navigation");
const menuButton = document.querySelector(".menu");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.classList.toggle("show");
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu":"Open navigation menu");
  navigation.classList.toggle("show", isOpen);
});
