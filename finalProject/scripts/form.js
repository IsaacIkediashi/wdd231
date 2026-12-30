const form = document.querySelector("form");

const submitButton = document.querySelector("#button");

const firstName = document.querySelector("#fname");
const lastName = document.querySelector("#lname");
const email = document.querySelector("#email");
const telephone = document.querySelector("#telephone");

const allInputs = document.querySelectorAll("input");

const inputs = [...allInputs];

const firstHelp = document.querySelector("#fname-help");
const secondHelp = document.querySelector("#lname-help");
const emailHelp = document.querySelector("#email-help");
const telHelp = document.querySelector("#tel-help");

const timeStamp = document.querySelector("#timestamp");

firstName.addEventListener("input", () => {
  const hasSpace = firstName.value.split("").some((char) => char.trim() === "");
  let fTitle = firstName.title;

  if (hasSpace) {
    firstHelp.textContent = `${fTitle} without space`;
    firstHelp.classList.remove("valid");
    firstHelp.classList.add("invalid");
  } else if (firstName.checkValidity() && firstName.value.trim() != "") {
    firstHelp.textContent = "Good";
    firstHelp.classList.remove("invalid");
    firstHelp.classList.add("valid");
  } else {
    firstHelp.textContent = "Enter a valid first name";
    firstHelp.classList.remove("valid");
    firstHelp.classList.add("invalid");
  }
});

lastName.addEventListener("input", () => {
  const hasSpace = lastName.value.split("").some((char) => char.trim() === "");
  let lTitle = lastName.title;

  if (hasSpace) {
    secondHelp.textContent = `${lTitle} without space`;
    secondHelp.classList.remove("valid");
    secondHelp.classList.add("invalid");
  } else if (lastName.checkValidity() && lastName.value.trim() != "") {
    secondHelp.textContent = "Good";
    secondHelp.classList.remove("invalid");
    secondHelp.classList.add("valid");
  } else {
    secondHelp.textContent = "Enter a valid last name";
    secondHelp.classList.remove("valid");
    secondHelp.classList.add("invalid");
  }
});

email.addEventListener("input", () => {
  let hasSpace = email.value.split("").some((char) => 
    char.trim() === "");
  let emailTitle = email.title;

  if (hasSpace) {
    emailHelp.innerHTML = `<li class="invalid">${emailTitle} without space</li>`;
  } else if (!email.checkValidity() || email.value.trim() == "") {
    emailHelp.innerHTML = `<li class="invalid">please enter a valid email</li>`;
  } else {
    emailHelp.innerHTML = `<li class="valid">Valid email entry</li>`;
  }
});

telephone.addEventListener("input", () => {
  if (telephone.checkValidity() && telephone.value.trim() != "") {
    telHelp.textContent = `Good`;
    telHelp.classList.remove("invalid");
    telHelp.classList.add("valid");
  } else {
    telHelp.textContent = `Insert a valid phone number`;
    telHelp.classList.remove("valid");
    telHelp.classList.add("invalid");
  }
});

timeStamp.value = new Date().toISOString();

form.addEventListener("submit", (e) => {
  inputs.forEach((input) => {
    if (!input.checkValidity()) {
      e.preventDefault();
    }
  });
});
