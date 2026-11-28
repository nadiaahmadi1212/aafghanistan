
/* ============================================================
   1. NAVIGATION ACTIVE LINK
   ============================================================ */

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* ============================================================
   2. SCROLL ANIMATION
   ============================================================ */

const destinationCards = document.querySelectorAll(".destination-card");

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


destinationCards.forEach(card => {

    card.classList.add("hidden");

    observer.observe(card);

});


/* ============================================================
   3. EXPLORE BUTTON SCROLL
   ============================================================ */

const exploreButton = document.querySelector(".nav-button");

exploreButton.addEventListener("click", function (event) {

    event.preventDefault();

    const destinations = document.querySelector("#destinations");

    destinations.scrollIntoView({
        behavior: "smooth"
    });

});


/* ============================================================
   4. LEARN MORE BUTTONS
   ============================================================ */

const learnMoreButtons = document.querySelectorAll(".learn-more");

learnMoreButtons.forEach(button => {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        const destinationName = this
            .querySelector("span")
            .parentElement
            .textContent
            .replace("↗", "")
            .trim();

        alert(
            "Welcome to " + destinationName +
            "! Discover the beauty of Afghanistan."
        );

    });

});


/* ============================================================
   5. IMAGE CLICK EFFECT
   ============================================================ */

const destinationImages = document.querySelectorAll(
    ".destination-image img"
);

destinationImages.forEach(image => {

    image.addEventListener("click", function () {

        this.classList.toggle("image-zoom");

    });

});


/* ============================================================
   6. PAGE LOADED
   ============================================================ */

window.addEventListener("load", function () {

    console.log("Afghanistan Destination Website Loaded Successfully!");

});