localStorage.setItem("name", "Raju") //set  and update - 5mb save only string

let val = localStorage.getItem("name") // get
localStorage.removeItem("name") // remove


console.log(val)
localStorage.clear()
//sessionStorage same as localStorage - 5mb

//cookies -- small data store - 4kb

let cookie =  document.cookie = "Ak@gmail.com"
console.log(cookie)