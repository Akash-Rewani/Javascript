//click , dblclick ,input , change , 


// const h1 = document.querySelector("h1");
// const btn = document.querySelector('.btn');
// btn.addEventListener("dblclick",()=>{
//     h1.textContent = "Change"
//     h1.style.color = "red"
// })


let h1 = document.querySelector('h1')
let btn = document.querySelector(".btn")
let div = document.querySelector('div')
function click() {
    h1.style.color = "red"
    h1.textContent = "Change"
    div.style.backgroundColor = "white"
    div.style.border = "1px solid green"
}

btn.addEventListener("click", click)
// btn.removeEventListener("click",click)


//input
// document.querySelector("input").addEventListener("input", (dets) => {
//     console.log(dets.data);
// })

//change

const sect = document.querySelector("select")
sect.addEventListener("change", (dets) => {
    // console.log(dets.target.value)
    document.querySelector("h2").textContent = `${dets.target.value }  Selected Done`
})

let inpVal = document.querySelector("input");
let upload = document.querySelector("#upload");

upload.addEventListener("click",()=>{
    inpVal.click();
})
inpVal.addEventListener("change",(dets)=>{
    upload.textContent = dets.target.files[0].name;
})