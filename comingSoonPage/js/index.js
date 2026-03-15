const monthsSpan = document.getElementById("months");
const daysSpan = document.getElementById("days");
const hoursSpan = document.getElementById("hours");
const minutesSpan = document.getElementById("minutes");
const secondsSpan = document.getElementById("seconds");

let countDownDate = new Date();
countDownDate = new Date(countDownDate.getFullYear() + 1, countDownDate.getMonth() - 6, 1);

const x = setInterval(() => {
    let now = new Date();
    let diff = countDownDate - now;
    let months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30));
    let days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30) / (1000 * 60 * 60 * 24)));
    let hours = Math.floor((diff % (1000 * 60 * 60 * 24) / (1000 * 60 * 60)));
    let minutes = Math.floor((diff % (1000 * 60 * 60) / (1000 * 60)));
    let seconds = Math.floor((diff % (1000 * 60) / 1000));
    monthsSpan.innerHTML = months
    daysSpan.innerHTML = days
    hoursSpan.innerHTML = hours
    minutesSpan.innerHTML = minutes
    secondsSpan.innerHTML = seconds
}, 1000);


// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
    'use strict'

    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation')

    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
            }

            form.classList.add('was-validated')
        }, false)
    })
})()