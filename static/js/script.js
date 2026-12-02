/* =========================
   TYPING ANIMATION
========================= */

const typingElement = document.getElementById("typing");

const titles = [
    "Software Engineer",
    "Python Developer",
    "Backend Developer"
];

let titleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeAnimation() {

    if (!typingElement) {
        return;
    }

    const currentTitle = titles[titleIndex];

    if (!deleting) {

        typingElement.textContent =
            currentTitle.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentTitle.length) {
            deleting = true;

            setTimeout(typeAnimation, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentTitle.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;

            titleIndex = (titleIndex + 1) % titles.length;
        }
    }

    const speed = deleting ? 50 : 100;

    setTimeout(typeAnimation, speed);
}


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

function initializeScrollReveal() {

    const revealElements = document.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(element => {
            element.classList.add("revealed");
        });

        return;
    }

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observerInstance.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(element => {
        observer.observe(element);
    });
}


/* =========================
   START ANIMATIONS
========================= */

document.addEventListener("DOMContentLoaded", () => {

    typeAnimation();

    initializeScrollReveal();

});