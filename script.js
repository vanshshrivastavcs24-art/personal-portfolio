/*=========================================
            HIRE ME BUTTON
=========================================*/

const hireBtn = document.getElementById("hire-btn");

hireBtn.addEventListener("click", () => {

    alert("😊 Thank you for showing interest!\n\nYou can contact me using the contact form below.");

});


/*=========================================
        READ MORE BUTTON
=========================================*/

const readMoreBtn = document.getElementById("read-more-btn");

const moreAbout = document.getElementById("more-about");

readMoreBtn.addEventListener("click", () => {

    if (moreAbout.style.display === "block") {

        moreAbout.style.display = "none";

        readMoreBtn.innerHTML = "Read More";

    }

    else {

        moreAbout.style.display = "block";

        readMoreBtn.innerHTML = "Read Less";

    }

});


/*=========================================
        MOBILE NAVIGATION
=========================================*/

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


/*=========================================
    CLOSE MENU AFTER CLICKING LINK
=========================================*/

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});
/*=========================================
            TYPING ANIMATION
=========================================*/

const typingText = document.getElementById("typing");

const professions = [
    "Frontend Developer",
    "Web Designer",
    "JavaScript Learner",
    "BCA Student"
];

let professionIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentText = professions[professionIndex];

    if (!deleting) {

        typingText.textContent = currentText.substring(0, charIndex++);

        if (charIndex > currentText.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typingText.textContent = currentText.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            professionIndex++;

            if (professionIndex >= professions.length) {

                professionIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);

}

typeEffect();


/*=========================================
        SCROLL TO TOP BUTTON
=========================================*/

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollBtn.style.display = "block";

    } else {

        scrollBtn.style.display = "none";

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*=========================================
        NAVBAR SCROLL EFFECT
=========================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(11,17,32,0.95)";

        header.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";

    } else {

        header.style.background = "rgba(11,17,32,0.75)";

        header.style.boxShadow = "none";

    }

});


/*=========================================
        DARK / LIGHT MODE
=========================================*/

const themeBtn = document.getElementById("theme-btn");

let darkMode = true;

themeBtn.addEventListener("click", () => {

    if (darkMode) {

        document.body.style.background = "#F8FAFC";
        document.body.style.color = "#111827";

        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

        darkMode = false;

    } else {

        document.body.style.background = "#0B1120";
        document.body.style.color = "#ffffff";

        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

        darkMode = true;

    }

});
/*=========================================
        CONTACT FORM VALIDATION
=========================================*/

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {

        alert("Please enter your name.");

        return;

    }

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;

    }

    if (message.length < 10) {

        alert("Message should contain at least 10 characters.");

        return;

    }

    alert("✅ Thank you! Your message has been submitted.");

    contactForm.reset();

});


/*=========================================
        SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/*=========================================
        SCROLL REVEAL ANIMATION
=========================================*/

const revealElements = document.querySelectorAll(
    ".section, .project-card, .achievement-card, .skill-card, .timeline-item"
);

function revealOnScroll() {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 120) {

            element.style.opacity = "1";

            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach((element) => {

    element.style.opacity = "0";

    element.style.transform = "translateY(50px)";

    element.style.transition = "all .8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/*=========================================
        ACTIVE NAVIGATION LINK
=========================================*/

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});
/*=========================================
        WELCOME MESSAGE
=========================================*/

window.addEventListener("load", () => {

    setTimeout(() => {

        console.log("Welcome to my Portfolio 🚀");

    }, 500);

});


/*=========================================
        THEME MEMORY
=========================================*/

const themeButton = document.getElementById("theme-btn");

let currentTheme = localStorage.getItem("theme");

if(currentTheme === "light"){

    document.body.classList.add("light-mode");

    themeButton.innerHTML = '<i class="fa-solid fa-sun"></i>';

}else{

    themeButton.innerHTML = '<i class="fa-solid fa-moon"></i>';

}

themeButton.addEventListener("click",()=>{

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        localStorage.setItem("theme","light");

        themeButton.innerHTML = '<i class="fa-solid fa-sun"></i>';

    }

    else{

        localStorage.setItem("theme","dark");

        themeButton.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

});


/*=========================================
            RIPPLE EFFECT
=========================================*/

const buttons = document.querySelectorAll(".btn");

buttons.forEach((button)=>{

    button.addEventListener("click",(e)=>{

        const circle=document.createElement("span");

        const diameter=Math.max(button.clientWidth,button.clientHeight);

        circle.style.width=circle.style.height=diameter+"px";

        circle.style.left=e.offsetX-diameter/2+"px";

        circle.style.top=e.offsetY-diameter/2+"px";

        circle.classList.add("ripple");

        const ripple=button.getElementsByClassName("ripple")[0];

        if(ripple){

            ripple.remove();

        }

        button.appendChild(circle);

    });

});


/*=========================================
        PRESS T TO SCROLL TOP
=========================================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="t" || e.key==="T"){

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

});


/*=========================================
        CURRENT YEAR
=========================================*/

const copyright = document.querySelector(".copyright");

if(copyright){

    copyright.innerHTML =
    `© ${new Date().getFullYear()} Vansh Shrivastav. All Rights Reserved.`;

}