// var let const comparison

// variable is like container which is store some value throughout the programm , may be we will need later that
// particular value , so we will access that value through the variable which we declared previous.


// the all way to write variable.
var b;
b = 30;
var b = 20;
c = 22;          // this not acceptable 
let d = 23;
// var d = 26 ;  re-declare its error let d and var d are same ; 
const e = 25;   // this is constant not variable , we can't change that value later of the programm.



var a = 12; // we know the value
var student_name = 'akash';  // we know the value

var num = ((24 * 34 - 68) % 12) * 122; // we dont'know the value

console.log(a, b, c, d, e);
console.log(student_name);
console.log(num);


// declaration and initialization
let first_name;
var last_name;   // this is declaration
var username = 'Akash'; // this is declare and initialize , initialize means [first value] given.
// const last_name;  this is error
const employee_name = 'Akash Verma';// this is correct
console.log(employee_name);


// var vs let

// var is add in the window, it is function scoped , we re-declare in same name which is used previos, is's not an error
// let is not add in the window, it is blocked scoped , we cant't re-declare in same name which is used previos, is's an error
var room_no = 103;
var room_no = 104; // not throw an error

let room_id = 1001;
// let room_id = 1002; throw an error for re-declare variable with same name , is room_id
const room_name = 'Aalaka house';
// const room_name = 'Alaka house'; same error with let and const for re-declare.

// let husband_name = 'Akash';
// let wife_name = 'Ruchika';

// const husband_name = 'Akash';
// const wife_name = 'Ruchika';

// function vs blocked scoped compare var and let
function FL_Name() { // function statement or function declaration
    var first_name = 'Ramnarayan';
    if (true) {
        let last_name = 'Sribastav';
        console.log(first_name)
        console.log(last_name)
        var hero_name = 'Allu Arjun'
    }

    console.log(first_name);
    console.log(last_name);
    console.log(hero_name);
}
FL_Name(); // function call


// scope  ---  global,functional,block  access variable in programm.
var y = 300; // that is global variable use throughout whole programm.
let yy = 400;
// functional scope - variable use only that particular function 

function ABCD() {
    var value_1 = 35;
    let value_2 = 36
    if (true) {
        var value_3 = 37
        console.log(value_1) // 35
    }
    console.log(value_1) // 35
    console.log(value_2) // 36
    console.log(value_3) // 37
    
}

// block scope - variable use only block of any function 
function ABDC() {
    if (true) {
        let age = 25;
        console.log(age); // 25
    }
    console.log(y); // 300
    console.log(yy); //400
    console.log('game value:' + game_value_1)  // here we use game_value_1 which is declare in a bolck in down of code
    // console.log(age); error age is defined in if block so not get access
}

// if we make a variable in a particular block of code with the help of var , var does't respect 
{
    var game_value_1 = 1001; // its not a function thats why we use this variable in throughout programm.
    console.log(game_value_1) // 1001
    let game_value_2 = 2001;
    console.log(game_value_2) // 2001
}
console.log(game_value_1) // 1001
// console.log(game_value_2) // error

ABCD()
ABDC()


// Temporal Dead Zone (TDZ)
// console.log(train_speed);




// let train_speed  = 80
// line 116 to 121 is temporal dead zone , it gives error Cannot access 'train_speed' before initialization
// but when we use var in that case we does not get any error like its shows undefined -
console.log(girl_age)


var girl_age = 18;

// Hoisting impact per type
// Hoisting 
// hoisting sab mai hota hai var,let,const but in var declare and initilize with undefined but let ,const only declare not initilize with undefined thatswhy give error can not acces before initilize not give error can not access before declare and initilize.
// variable divided into 2 part declare and initialize ,declare part is in TOP and inilize is in Bottom, compiler do that like
// var xyz = 306; like ----- 

var xyz = undefined;

console.log(xyz);

xyz = 306
console.log(xyz)

let boy_age = undefined;
console.log(boy_age)
boy_age = 31
// let boy_age = 31;
