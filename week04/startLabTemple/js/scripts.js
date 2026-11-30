import { temples } from "../data/temples";
import {url} from "../data/temples";

const showHere = document.querySelector("#showHere");
const mydialog = document.querySelector("#mydialog")
const mytitle = document.querySelector("#mydialog h2");
const myclose = document.querySelector("#mydialog button");
const myinfo = document.querySelector("#mydialog p");

myclose.addEventListener("click", ()=> mydialog.closest())


function displayItems(data){
 data.forEach(x => {
   const photo = document.createElement("img");
   photo.src = `${url}${x.path}`;
   photo.alt = x.name;

   photo.addEventListener("click", () => showStuff(x));
   showHere.appendChild(photo);
 })
}


function showStuff(x){
 mytitle.innerHTML = x.name;
 myinfo.innerHTML = `Dedicated ${x.dedication} by ${x.person} as temple number ${x.number}`;
 mydialog.showModal()
}

displayItems(temples);