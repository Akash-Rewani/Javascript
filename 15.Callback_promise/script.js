// function abc(fnc) {
//     setTimeout(fnc,Math.floor(Math.random() * 10) * 1000);
// }
// abc(function(){
//     console.log("hey")
// });


// callback
// this is hidden code , library
/*
function profile(username, cb) {
    console.log("Fetching profile data....")
    setTimeout(() => {
        console.log(`profile fetched of ${username}`)
        cb({ _id: 121212, username, age: 22, email: "akash@gmail.com" })
    }, 3000)
}
function Allpost(id, cb) {
    console.log("Fetching all posts....")
    setTimeout(() => {
        cb({ _id: id, posts: ["hey ", " hi", "kiya"] })
    }, 3000)
}
function savedPosts(id, cb) {
    console.log("Fetching  saved posts...")
    setTimeout(() => {
        cb({ _id: id, saved: [1, 2, 3, 4, 5] })
    }, 3000)
}
// we write this in our code 
// this is example of callback hell
profile("Aasha", function (profileData) {
    console.log(profileData)
    Allpost(profileData._id, function (posts) {
        console.log(posts)
        savedPosts(profileData._id, function (saved) {
            console.log(saved)
            //....
            //.... callback hell
        })
    });
})

*/

/*
// Promises
let pr = new Promise((resolve, reject) => {
    setTimeout(() => {
        let randomNum = Math.floor(Math.random() * 10)
        if (randomNum > 5) {
            resolve("resolved with" + " " + randomNum)
        } else {
            reject("reject with" + " " + randomNum)
        }
    }, 3000);
})

pr.then((val) => {
    console.log(val)
})
pr.catch((val) => {
    console.log(val)
})
*/
// async await


let pr = new Promise((resolve, reject) => {
    setTimeout(() => {
        let randomNum = Math.floor(Math.random() * 10)
        if (randomNum > 5) {
            resolve("resolved with" + " " + randomNum)
        } else {
            reject("reject with" + " " + randomNum)
        }
    }, 2000);
})

async function abcd() {
    try {
        let val = await pr;
        console.log(val);
    }
    catch (err) {
        console.log(err);
    }

}
abcd()