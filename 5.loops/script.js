//loops     -   while , do while , for , for in , for of , for each

// for

for (let i = 1; i < 11; i++) {
    console.log(i);
}
console.log('end')

// continue
for (let k = 1; k < 11; k++) {
    if (k === 5) { // skip 5
        continue;
    }
    console.log(k);
}
console.log('end')



// while with break
let i = 1;
while (i < 11) {
    console.log(i);
    if (i === 7)
        break;
    i++;
}
console.log('end')

// do while
let j = 1;
do {
    console.log(j)
    j++;
} //while (j < 11)
while (j < 11)





//   Math.floor()  delete the last digit of a number
let num = 23456;
num = Math.floor(num / 10);
console.log(num);