// Function in Javascript

// 1.if we write any code it execute imedietly but we do not want that 
// we want when we need that thats time function will be execute , means whenever we want 
// at that time function will run , not automacilly run. thats why we use function.

// 2.re use, that particular function when we need

function Nm() {  // this is called function declaretion or function statement
    console.log("Start")
}
Nm() // function call when we want "start" we will call it function

function print() {
    console.log("print - 1")
    console.log("print - 2")
    console.log("print - 3")
    console.log("print - 4")
    console.log("print - 5")
    console.log("print - 6")
}
print();//print 6 times print value  with function call
print(); // again 6 time print 

// types we write function code
function fnc() {   // this is also function statement

}
const fnc = function () {  // we also write with let insted of const , this type fuction callaed function expression

}
const fnc_ = () => { // this is also function expression , its called fat arrow function ()=>{}

}

const sum = (x, y) => { // x and y are parameters
    let sum = x + y
    console.log(`Sum is : ${sum}`);
}
sum(5, 6); // here we pass arguments // ans 11
sum(10, 30); // here we pass arguments  ans //40

const sub1 = (a, b) => {

    console.log(a, b);
}
sub1(); // out undefined undefined because not pass arguments


const sub2 = (a, b) => {
    let subval = a - b;
    console.log(subval);
}
sub2(); // output is NaN

// default parameters
const sub3 = (a = 1, b = 1) => { // default parameters we assign
    let subval = a - b;
    console.log(subval);
}
sub3(); // not pass any arguments , then we use default parameter, if pass  arguments that value works not default 
sub3(10, 1) // output 9 , here not work default parameters

//spread parameters or // rest parameters same 

function MM(a, b, c, ...value) {
    console.log(a, b, c, value)
}
MM(2, 3, 4, 5, 6, 7, 9, 8);


// return 
function MNM() {
    return 12;
}
// let val = MNM();  
console.log(MNM()); // 12


function MNM(val) {
    return 12 + val;
}
// let val = MNM();
console.log(MNM(20)); // 12 + 20 = 32

// *********************************************//

// first class function 
// function , treats like values is called first class function  
function ABC(val) {
    val();
}
ABC(function () {
    console.log("Hello")  // Hello
});


// higher order function
// function , who return one function  or accept one function , this is higher order function
function ABC(val) { // this is heigher order function accept function parameters
    val();
}
ABC(function () {
    console.log("Hello")  // Hello
});

function ABC() {  // this also heigher order function , because it return a function
    return function () {
        console.log('Hi')
    };
}
ABC()()

// pure and impure function
let count = 1;
function PureImurefun_1() { // this function can not change count value , its a pure_function
    console.log("Not change anything");
}
function PureImurefun_2() {  // this function change count value  , its a impure_function
    count++;
    console.log(count)
}
PureImurefun_2()


// Closures 
function printVal() {
    let count_2 = 12
    return function () {
        console.log(count_2) // use parent function variable
    }
}
// dynamic scope not exist in js
// and lexical scope in function
function abcd() {
    let a = 10;  // use all function
    function efgh() {
        let b = 20; // use last two function
        function ijkl() {
            let c = 30; // use only last function
        }
    }
}
//IIFE (immediately invoked function expression)
(function hh() {
    console.log('IIFE');
})();
// hoisting in function declration and function expression
mul();
mul();


function mul() {
    console.log('MUL') // it works , we use this function before create
}

const mul = function () { // it not works , error , can not acces before initialization
    console.log("MUL")
}


// Q. Add all numbers through rest or sprade parameters
const total = (...val) => {
    let total_val = 0;
    val.forEach((i) => {
        total_val = total_val + i;
    })
    console.log(total_val)
}
total(1, 2, 3, 4, 5); // 15


// Q2. discount calculator in any price any discount value 
function discountCalculate(discount){
    return function(price){
        return price - price * (discount / 100)
    }
}
let discounter = discountCalculate(10);
let ans = discounter(1000);
console.log(ans)
