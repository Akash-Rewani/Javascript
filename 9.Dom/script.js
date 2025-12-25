// selecting elements through 
// getElementById , getElementsByClassName , querySelector - select first elem , querySelectorAll

// document.getElementById("heading").textContent = "Dom Class";


// const smallHeadings = document.getElementsByClassName("small-heading");
// for (let i = 0; i < smallHeadings.length; i++) {
//     smallHeadings[i].textContent = "React";
// }

document.querySelector("h2").innerText = 'Hi'
document.querySelector("h2").textContent = 'Hii'

document.querySelector("h2").innerHTML = "<i>Hii Baby</i>" // change html through innerHTML
// document.querySelector("h2").innerHTML = "<small>Hii Baby</small>"
// document.querySelector("h2").innerHTML = "<big>Hii Baby</big>"

// Attribute Manipulation
// getAttribute , setAttribute , removeAttribute 

// document.querySelector("a").href = "https://www.google.com"
document.querySelector("a").setAttribute("href" , "https://www.google.com") ;
const a = document.querySelector("a").getAttribute("href");
console.log(a)

// Dynamic Dom Manipulation 
// createElement , appendChild , removeChild , prepend 

let h3 = document.createElement("h3");
h3.textContent = "Website Completed";
document.body.append(h3); // add after script
document.body.prepend(h3); // add before script


let h4  = document.createElement("h4");
h4.textContent = "Last Child in the div!";
// document.querySelector("div").appendChild(h4);
let div = document.querySelector("div");
div.prepend(h4);
div.append(h4); // add multiple elements at once , modern approach
div.appendChild(h4) // add a single element at a time , older approach not recomended

// add style through DOM 
const sec = document.querySelector("section");
// sec.classList.add("sec");
// sec.classList.remove("sec")
sec.classList.toggle("sec");  // opposite work with help of toggle



// textContent vs innerText
// textContent is fast , newversion 
// innerText is slow , olderversion
// textContent change all text which are invisible or display-none but
// innerText do not change all ,change specific which is visible 
// always recomended textContent insted of innerText
