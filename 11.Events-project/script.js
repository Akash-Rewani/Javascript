const main = document.querySelector(".main")
const inputs = document.querySelectorAll("input")
const btn = document.querySelector(".btn")
const last = document.querySelector(".last")


btn.addEventListener("click", (dets) => {
    dets.preventDefault()
    const card = document.createElement("div")
    card.classList.add("card")
    const img = document.createElement("img");
    img.classList.add("img")
    img.setAttribute("src", inputs[0].value)
    const h3 = document.createElement("h3");
    h3.textContent = inputs[1].value
    const h4 = document.createElement("h4");
    h4.textContent = inputs[2].value
    const p = document.createElement("p")
    p.textContent = inputs[3].value


    card.append(img)
    card.append(h3)
    card.append(h4)
    card.append(p)
    main.append(card)

    inputs.forEach((inp) => {
        if (inp.type != "submit") {
            inp.value = ""
        }
    })
})



// last.addEventListener("mouseover", () => {
//     last.style.backgroundColor = "red"

// })
// last.addEventListener("mouseout", () => {
//     last.style.backgroundColor = "green"
// })

// window.addEventListener("mousemove",(dets)=>{
//     last.style.top = dets.clientY + "px"
//     last.style.left = dets.clientX + "px"
// })

//event bubling 
//find event child to parent 
let ul = document.querySelector("ul") 
ul.addEventListener("click",(dets)=>{
    dets.target.classList.toggle("lt")
})