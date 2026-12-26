const params = new URLSearchParams(window.location.search);

document.querySelector("#fname").textContent = params.get("fname");
document.querySelector("#lname").textContent = params.get("lname");
document.querySelector("#email").textContent = params.get("email");
document.querySelector("#telephone").textContent = params.get("tel-number");