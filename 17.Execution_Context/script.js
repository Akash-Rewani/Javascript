//execution context

// whenever in js created a fuction js created a execution context , it s a 
// process which is run two different phase memory phase and execution phase
// means all the variable and code store in a particular memory which is 
// allocated then code execution or run then output comes .it is hypotheticall senario 


// dynamic scope
let a = 10;
function abcd() {
    console.log(a);

}
function efgh() {
    let a = 11;  // if dynamic  scope then print this but js is not dynamic , its follow lexical scoping
    abcd();
}
efgh()

//toaster   

function showToast(message, duration = 2000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.style.visibility = 'visible';
    toast.style.opacity = '1';
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.visibility = 'hidden';
    }, duration);
}

showToast('Hello, this is a toaster notification!');
setTimeout(() => {
    showToast('Download Done!');
}, 2000); 

