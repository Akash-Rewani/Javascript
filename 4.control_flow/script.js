// if , else , else if 
if (10 > 20) {
    console.log('This is false');
}
else if (15 < 10) {
    console.log('This is true');
}
else {
    console.log('This is also false');
}


// switch case
switch (value = 3) {
    case 1: console.log(`this is ${value + 1}`);
        break;
    case 2: console.log(`this is ${value + 2}`);
        break;
    case 3: console.log(`this is ${value + 3}`);
    // if not break execute case 3 and 4
    case 4:
        console.log(`this is ${value + 4}`);
        break;
    default:
        console.log(`this is ${value}`);
}

// early return 
function Marks(value) {
    if (value < 25) return 'Fail';
    else if (value <= 40) return 'D';
    else if (value <= 60) return 'C';
    else if (value <= 70) return 'B';
    else if (value <= 90) return 'A+';
    else return 'AA';
}
let marks = Marks(91);
console.log(marks);