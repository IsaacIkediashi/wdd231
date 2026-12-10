const loader = document.querySelector(".loader");
const header = document.querySelector("header");
const main = document.querySelector("main");
const footer = document.querySelector("footer");

window.addEventListener("load", () => {
  header.style.visibility = "hidden";
  main.style.visibility = "hidden";
  footer.style.visibility = "hidden";

  setTimeout(() => {
    loader.classList.add("hide");
    header.style.visibility = "visible";
    main.style.visibility = "visible";
    footer.style.visibility = "visible";
  }, 3000);
});
