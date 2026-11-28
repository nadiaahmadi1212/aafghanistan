

/* =========================================================
   AFGHANVISTA
   CULTURE & HISTORY — PREMIUM JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. SCROLL REVEAL ANIMATION
    ===================================================== */

    const revealElements = document.querySelectorAll(`
        .history-card,
        .culture-card,
        .section-label,
        .section-heading-large,
        #history .text-center p,
        #culture .text-center p,
        .hero-stat,
        .culture-hero-label,
        .culture-hero-description
    `);

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);
                }

            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =====================================================
       2. HEADER SCROLL EFFECT
    ===================================================== */

    const header = document.querySelector(".header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 60) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    /* =====================================================
       3. HERO PARALLAX
    ===================================================== */

    const hero = document.querySelector(".culture-hero");
    const heroGallery = document.querySelector(".hero-moving-gallery");

    let ticking = false;

    function updateParallax() {

        if (!hero || !heroGallery) return;

        const scrollY = window.scrollY;

        if (scrollY < hero.offsetHeight) {

            heroGallery.style.transform =
                `translateY(${scrollY * 0.20}px)`;

        }

        ticking = false;
    }

    window.addEventListener("scroll", () => {

        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }

    }, {
        passive: true
    });


    /* =====================================================
       4. PAUSE GALLERIES ON HOVER
    ===================================================== */

    const galleries = document.querySelectorAll(`
        .hero-gallery-track,
        .mini-gallery-track,
        .culture-mini-track
    `);

    galleries.forEach(gallery => {

        const parent = gallery.parentElement;

        if (!parent) return;

        parent.addEventListener("mouseenter", () => {
            gallery.style.animationPlayState = "paused";
        });

        parent.addEventListener("mouseleave", () => {
            gallery.style.animationPlayState = "running";
        });

    });


    /* =====================================================
       5. SMOOTH SCROLL FOR INTERNAL LINKS
    ===================================================== */

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") return;

            const target = document.querySelector(targetID);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    /* =====================================================
       6. IMAGE LOADING EFFECT
    ===================================================== */

    const images = document.querySelectorAll("img");

    images.forEach(img => {

        img.addEventListener("load", () => {
            img.classList.add("image-loaded");
        });

        if (img.complete) {
            img.classList.add("image-loaded");
        }

    });


    /* =====================================================
       7. BACK TO TOP BUTTON
    ===================================================== */

    const backToTop = document.createElement("button");

    backToTop.className = "back-to-top";
    backToTop.innerHTML = "↑";

    backToTop.setAttribute("aria-label", "Back to top");

    document.body.appendChild(backToTop);

    function toggleBackToTop() {

        if (window.scrollY > 500) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

    window.addEventListener("scroll", toggleBackToTop, {
        passive: true
    });

    toggleBackToTop();

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* =====================================================
       8. CARD MOUSE EFFECT
    ===================================================== */

    const cards = document.querySelectorAll(`
        .history-card,
        .culture-card
    `);

    cards.forEach(card => {

        card.addEventListener("mousemove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);

        });

    });


    /* =====================================================
       9. ACTIVE NAVIGATION
    ===================================================== */

    const sections = document.querySelectorAll(
        "#history, #culture"
    );

    const navLinks = document.querySelectorAll(
        ".navigation a"
    );

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                navLinks.forEach(link => {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(
                    `.navigation a[href="#${entry.target.id}"]`
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }

            });

        },
        {
            threshold: 0.35
        }
    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    /* =====================================================
       10. PAGE LOADED
    ===================================================== */

    document.body.classList.add("page-loaded");

    console.log("AFGHANVISTA Culture page initialized successfully.");

});