//Data Types
// Premitivies  -- number , string , boolean , null , NaN , undefined , symbol , bigInt [directly copy] [typeof()]

// refference   -- array , object , function [cant not directly copy]  [instanceof()] to find type 

// let a = 01;  error big confusion


let num = 121;
let user_name = "akash";
let score = true;
let roll_no = undefined;
let selected_student = null;
let another_num = NaN;
let other_num = 2929988388838388383n;

console.log(typeof(num)); // number
console.log(typeof(user_name)); // string
console.log(typeof(score)); // boolean
console.log(typeof(roll_no)); // undefined
console.log(typeof(selected_student)); // object
console.log(typeof(another_num)); // number  //  treat as a failed number ex. 2*'ak' - NaN
console.log(typeof(other_num)); // bigint

let x = 20;
let y = x; //if we change y value it can not change x value
let arr = [2,4,5,6]
let arr2 = arr;  //if we change arr2 value it also change of arr value
console.log(x);
console.log(y);


// Dynamic Typing  
// other programming language we can not change int or number  value to string , but in Js it possible thatswhy it is dynamic type lanuage
let abc = 1033;
abc = true;
abc = null;
abc = 'AKASH';
abc = undefined
console.log(abc);


// types of quirks 
let another_num1 = NaN;
let selected_student1 = null;

console.log(NaN === NaN); // false
console.log(typeof(another_num1)); // number
console.log(typeof(selected_student1)); // object


// .1 + .4
// 0.5  ans
// .1 + .2
// 0.30000000000000004  ans

// [] + []
// ''   ans

// 1 + '1'
// '11'   ans

//  1 == '1'
// true    ans

//  1 === '1'
//  false    ans 


// type coercion ( == vs ===)

let a = 77;
a = a + '77'  // automatically convert number into string , its called type coersion
console.log(a); 

// truthy vs falsy values 

// 0 , null, false, undefined , "", NaN , document.all all are falsy value
// rest all truthy value