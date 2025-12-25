//Arrays
let marks = [20, 93, 56, 70, 54];
marks[1] = 200;
console.log(marks[1]); // 200
console.log(marks[3]); // 70
console.log(marks[23]); // undefined

//methods
marks.push(500)  // add 500 at last
marks.pop(); // delete the last value here, 500 so here ans will undefined
marks.shift(); // delete first value of the array , here 20 delete , and 200 shift in 0 index //200
marks.unshift(105);// add 105 at 0 index
console.log(marks[5]); // 500

// splice vs slice
// splice change actual array but slice copy and return new array not change main array
let _marks = [100, 200, 300, 400, 500];
// _marks.splice(2,1) // 2 index 1 value delete //ans - 100 200 400 500
_marks.splice(2, 2) // 2 index 2 value delete // answer - 100 200 500

//slice
let new_marks = _marks.slice(0, 3) // copy a new array [100 200 300] 0 index to before 3rd index
console.log(new_marks)

//reverse
let students = ['ak', 'bk', 'ck', 'dk'];
students.reverse();
console.log(students) // [ 'dk', 'ck', 'bk', 'ak' ] reverse the array , change the main array

//sort
let room_1 = [103, 105, 104, 102];
room.sort();
console.log(room_1) // [ 102, 103, 104, 105 ] sort the array

let room_2 = [103, 105, 104, 102];
room_2.sort(function (a, b) {
    return a - b
});
console.log(room_2) // [ 102, 103, 104, 105 ] sort the array in accending  order  (small to big)

let _room_2 = [103, 105, 104, 102];
_room_2.sort(function (a, b) {
    return b - a
});
console.log(_room_2) // [ 105, 104, 103, 102 ] sort the array in deccending order (big to small)

//for each 
let car_no = [333, 444, 111, 222, 777];
car_no.forEach((value) => {
    console.log(value + 1) // 334 445 112 223 778 print all new line
})

//map 
//map create new array
// map use when create new array basis of current array, its conatain some value
// map is like foreach bur here return mandetory , if not return it will undefined
let arr = [11, 62, 3, 4, 25];
let new_arr = arr.map((val) => {
    if (val > 10) {
        return val;
    }

})
console.log(new_arr) //[ 11, 62, undefined, undefined, 25 ]

//filter
// filter also create new array 
// it contain some value of main array and some value left
// retrun only true or false
let arr_2 = [1, 2, 3, 4, 5, 6, 7, 8];
let new_arr_2 = arr_2.filter((val) => {
    if (val > 4) {
        return true;
    }
})
console.log(new_arr_2) // [ 5, 6, 7, 8 ] all are grater than 4

//reduce 
let arr_ = [1,2,3,4,5,6,7,8];

let ans = arr_.reduce((accumulator , val)=>{
    return accumulator + val;
},0) // accumulator = 0
console.log(ans) //36 all add , reduce all value into a songle a variable








