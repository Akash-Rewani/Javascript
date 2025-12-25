// setTimeout(() => {
//     console.log("Hello!")
// }, 5000)

// // setInterval(()=>{
// //     console.log("Hello")
// // },5000)

// const time_out = setTimeout(() => { //clear above timeout , clearInerval
//     console.log("Clear")
// }, 2000)

// clearTimeout(time_out)

// let count = 11;
// let interval = setInterval(() => {
//     if (count > 0) {
//         count--;
//         console.log(count)
//     }
//     else {
//         clearInterval(interval)
//     }

// }, 1000)


// let percent = 0;
// const progressBar = document.querySelector('.progress');
// const percentText = document.querySelector('.percent');

// const interval = setInterval(() => {
//     if (percent == 100) {
//         clearInterval(interval);
//         document.querySelector('h2').textContent = 'Download Complete!';
//     } else {
//         percent++;
//         progressBar.style.width = `${percent}%`;
//         percentText.textContent = `${percent}%`;
//     }
// }, 30);


    let percent = 0;
    const circle = document.querySelector('circle.progress');
    const percentText = document.querySelector('.percent');

    const updateProgress = () => {
        const radius = 50;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (percent / 100) * circumference;

        circle.style.strokeDashoffset = offset;
        percentText.textContent = percent + '%';
    };

    const interval = setInterval(() => {
        if (percent >= 100) {
            clearInterval(interval);
            document.querySelector('h2').textContent = 'Download Completed';
        } else {
            percent++;
            updateProgress();
        }
    }, 100);



