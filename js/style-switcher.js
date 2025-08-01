const styleSwitchtoggler = document.querySelector(".style-switcher-toggler")
styleSwitchtoggler.addEventListener('click', () => {
    document.querySelector('.style-switcher').classList.toggle('open');
})
window.addEventListener("scroll", function () {
    if (document.querySelector(".style-switcher").classList.contains("open")) {
        document.querySelector(".style-switcher").classList.remove("open");
    }

})

const alternateStyles = document.querySelectorAll(".alternate-style");
function setActiveStyle(color) {
    alternateStyles.forEach((link) => {
        if (color === link.getAttribute("title")) {
            link.removeAttribute("disabled");
        }
        else {
            link.setAttribute("disabled", "true");
        }
    })

}
const dayNight = document.querySelector(".day-night");
dayNight.addEventListener('click', () => {
    dayNight.querySelector('i').classList.toggle("fa-sun");
    dayNight.querySelector('i').classList.toggle("fa-moon");
    document.body.classList.toggle("dark");

})
window.addEventListener("load", () => {
    if (document.body.classList.contains("dark")) {
        if (dayNight.querySelector('i').classList.contains("fa-moon")) {
            dayNight.querySelector('i').classList.remove("fa-moon")
            dayNight.querySelector('i').classList.add("fa-sun")
        } else {
            dayNight.querySelector('i').classList.add("fa-sun")
        }
    }
    else {

        if (dayNight.querySelector('i').classList.contains("fa-sun")) {
            dayNight.querySelector('i').classList.add("fa-moon")
            dayNight.querySelector('i').classList.remove("fa-sun")
        } else {
            dayNight.querySelector('i').classList.add("fa-moon")
        }

    }
})