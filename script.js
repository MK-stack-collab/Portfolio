const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");
const icon = menu.querySelector("i");
const moon = document.querySelector(".moon");
const sun = document.querySelector(".sun");
const lightdarkbtn = document.getElementById("lightdarkbtn");
const body = document.body;
const themeIcon = lightdarkbtn.querySelector("i");


if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    themeIcon.classList.replace("fa-moon", "fa-sun");
}

menu.onclick = function () {

    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){
        icon.classList.replace("fa-bars","fa-xmark");
    }else{
        icon.classList.replace("fa-xmark","fa-bars");
    }

}

lightdarkbtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("theme", "dark");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("theme", "light");
    }
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        formStatus.textContent = "Thanks for reaching out! Your message has been received.";
        contactForm.reset();
    });
}

const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
}



