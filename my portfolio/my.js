// ==============================
// LOADER
// ==============================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1500);

});


// ==============================
// TYPING ANIMATION
// ==============================

const typing = document.querySelector(".typing");

const words = [

    "Web Developer",

    "C++ Developer",

    "Python Programmer",

    "Software Engineer",

    "Frontend Developer",

    "AI Enthusiast"

];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();


// ==============================
// SCROLL TO TOP BUTTON
// ==============================

const topBtn = document.createElement("button");

topBtn.id = "topBtn";

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};


// ==============================
// ACTIVE MENU
// ==============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("header nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ==============================
// SMOOTH FADE EFFECT
// ==============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

});

document.querySelectorAll("section").forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(50px)";

    section.style.transition = "1s";

    observer.observe(section);

});
// =====================================
// MOBILE MENU
// =====================================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector("header nav");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("show");
});

// =====================================
// CLOSE MENU AFTER CLICK
// =====================================

document.querySelectorAll("header nav a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

    });

});

// =====================================
// PROJECT CARD HOVER EFFECT
// =====================================

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mousemove", () => {

        card.style.transform = "translateY(-10px) scale(1.05)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});

// =====================================
// LIVE YEAR IN FOOTER
// =====================================

const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Muhammad Ihtesham | All Rights Reserved.`;
}

// =====================================
// WELCOME MESSAGE
// =====================================

setTimeout(() => {
    console.log("Welcome to Muhammad Ihtesham Portfolio");
}, 1000);

// =====================================
// BUTTON RIPPLE EFFECT
// =====================================

document.querySelectorAll(".btn, .btn2").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const size = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = size + "px";
        circle.style.height = size + "px";

        circle.style.left = (e.offsetX - size / 2) + "px";
        circle.style.top = (e.offsetY - size / 2) + "px";

        circle.classList.add("ripple");

        this.appendChild(circle);

        setTimeout(() => {
            circle.remove();
        }, 600);

    });

});