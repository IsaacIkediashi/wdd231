const params = new URLSearchParams(window.location.search);

document.querySelector("#fname").textContent = params.get("fname");
document.querySelector("#lname").textContent = params.get("lname");
document.querySelector("#email").textContent = params.get("email");
document.querySelector("#telephone").textContent = params.get("tel-number");
document.querySelector("#organizational-title").textContent = params.get("organizational-title");
document.querySelector("#organizational-name").textContent = params.get("organization");
document.querySelector("#membership").textContent = params.get("membership");
document.querySelector("#description").textContent = params.get("description");
document.querySelector("#timestamp").textContent = params.get("timestamp");