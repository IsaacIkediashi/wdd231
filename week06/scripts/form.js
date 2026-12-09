const form = document.querySelector("form");
const allInputs = document.querySelectorAll("input");

const inputs = [...allInputs];

inputs.forEach(input => {
 input.addEventListener("input", () =>{
  if(input.checkValidity()) displayMessage();
 })
})

form.addEventListener("submit", (e) => {
 e.preventDefault();
})


function displayMessage(){

}





