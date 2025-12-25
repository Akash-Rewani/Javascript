//Objects

const user = {
    name: "Akash",  // object key is name  -- object value is Akash
    address: {
        city: "Bhopal",
        pin: 234523,
        location: {
            lat: 23.6,
            lng: 32.2,
        },
    },
};

console.log(user.address.location.lat); // called deep access // output 23.6
let { lat, lng } = user.address.location; // called destructuring 

console.log(lng); // 32.2
console.log(lat); // 23.6


let obj = {
    name: "Akash",
    email: "Akash@gmail.com",
    age: 22,

};
for (let key in obj) {
    console.log(key, obj[key]);
}

let obj2 = { // copy in obj2 from obj through spread operators
    ...obj
};

//  when we copy nested objects through spread operator , copy refferece , means if we will change obj1 also change obj2
// not real copy possible in spread
// thats why we use deep cloning
const user2 = {
    name: "Parth",
    address: {
        city: "Kolkata",
        pin: 723145,
        location: {
            lat: 21.5,
            lng: 72.2,
        },
    },
};
let user3 = JSON.parse(JSON.stringify(user)); // we convert object into string then string to object , copy real value not reffenress


// Computed Properties
let role = "admin"
let obj_ = {
    user:"Akash",
    age:22,
    position:"developer",

    [role]:"operator"
}

const user_ = {

    "first-name":"Akash"
} ;
// user.first-name; error
user_["first-name"]; // access with out error
