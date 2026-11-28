

/* =========================================================
   AFGHANVISTA - MAIN JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Selectors
    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];


    /* =====================================================
       1. MOBILE NAVIGATION
       ===================================================== */

    const header = $(".header");
    const nav = $(".navigation");
    const navWrapper = $(".nav-wrapper");

    if (header && nav && navWrapper) {

        const menuButton = document.createElement("button");

        menuButton.className = "mobile-menu-button";
        menuButton.setAttribute("aria-label", "Toggle navigation");
        menuButton.setAttribute("aria-expanded", "false");

        menuButton.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;

        navWrapper.appendChild(menuButton);

        const mobileMenu = document.createElement("div");

        mobileMenu.className = "mobile-menu";

        mobileMenu.innerHTML = nav.innerHTML;

        header.appendChild(mobileMenu);

        function toggleMenu() {
            const isOpen = mobileMenu.classList.toggle("open");

            menuButton.classList.toggle("active", isOpen);

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            document.body.classList.toggle(
                "menu-open",
                isOpen
            );
        }

        menuButton.addEventListener("click", toggleMenu);

        mobileMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.remove("open");
                menuButton.classList.remove("active");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                document.body.classList.remove("menu-open");

            });

        });

        document.addEventListener("click", event => {

            if (
                !header.contains(event.target) &&
                mobileMenu.classList.contains("open")
            ) {

                mobileMenu.classList.remove("open");
                menuButton.classList.remove("active");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                document.body.classList.remove("menu-open");

            }

        });

    }


    /* =====================================================
       2. FIX NAVIGATION LINKS
       ===================================================== */

    $$("a").forEach(link => {

        const href = link.getAttribute("href");

        if (!href) return;

        // Fix the invalid tours link
        if (href === "#tours package") {
            link.setAttribute("href", "#tours");
        }

    });


    /* =====================================================
       3. HEADER SCROLL EFFECT
       ===================================================== */

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 80) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();


    /* =====================================================
       4. ACTIVE NAVIGATION
       ===================================================== */

    const sections = $$(
        "main section[id], footer[id]"
    );

    const navLinks = $$(
        ".navigation a, .mobile-menu a"
    );

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 160;

            if (window.scrollY >= sectionTop) {
                currentSection = section.id;
            }

        });

        navLinks.forEach(link => {

            const href = link.getAttribute("href");

            link.classList.remove("active");

            if (href === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation
    );

    updateActiveNavigation();


    /* =====================================================
       5. SCROLL REVEAL
       ===================================================== */

    const revealElements = $$(
        ".intro-grid, .section-heading, " +
        ".destination-card, .stat-item, " +
        ".tour-card, .feature, .moments-grid, " +
        ".testimonial, .newsletter-inner, .footer-top"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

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
       6. STAGGERED CARD ANIMATION
       ===================================================== */

    const staggerGroups = [
        ".destination-grid",
        ".tour-grid",
        ".features-grid",
        ".testimonial-grid",
        ".stats-grid"
    ];

    staggerGroups.forEach(selector => {

        const group = $(selector);

        if (!group) return;

        const children = [...group.children];

        children.forEach((child, index) => {

            child.style.transitionDelay =
                `${Math.min(index * 100, 500)}ms`;

        });

    });


    /* =====================================================
       7. ANIMATED COUNTERS
       ===================================================== */

    const counterElements = $$(
        ".stat-item strong, .hero-meta strong"
    );

    function animateCounter(element) {

        if (element.dataset.counted === "true") {
            return;
        }

        element.dataset.counted = "true";

        const originalText = element.textContent.trim();

        const number = parseFloat(
            originalText.replace(/,/g, "")
        );

        if (isNaN(number)) return;

        const suffix = originalText.includes("+")
            ? "+"
            : "";

        const duration = 1800;

        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            // Smooth easing
            const easeOut = 1 - Math.pow(
                1 - progress,
                4
            );

            const currentNumber =
                Math.floor(number * easeOut);

            element.textContent =
                currentNumber.toLocaleString("en-US")
                + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = originalText;
            }

        }

        requestAnimationFrame(updateCounter);

    }

    const counterObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateCounter(entry.target);

                    counterObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.5
        }
    );

    counterElements.forEach(counter => {
        counterObserver.observe(counter);
    });


    /* =====================================================
       8. IMAGE LIGHTBOX
       ===================================================== */

    const galleryImages = $$(
        ".destination-card img, " +
        ".tour-image img, " +
        ".moments-main img, " +
        ".mini-image img"
    );

    const lightbox = document.createElement("div");

    lightbox.className = "lightbox";

    lightbox.innerHTML = `
        <button class="lightbox-close"
                aria-label="Close image">×</button>

        <button class="lightbox-prev"
                aria-label="Previous image">‹</button>

        <img class="lightbox-image" src="" alt="">

        <button class="lightbox-next"
                aria-label="Next image">›</button>

        <div class="lightbox-caption"></div>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = $(".lightbox-image");
    const lightboxCaption = $(".lightbox-caption");

    let currentImageIndex = 0;

    function openLightbox(index) {

        currentImageIndex = index;

        const image = galleryImages[index];

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightboxCaption.textContent = image.alt;

        lightbox.classList.add("active");

        document.body.classList.add("lightbox-open");

    }

    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.classList.remove(
            "lightbox-open"
        );

    }

    function nextImage() {

        currentImageIndex =
            (currentImageIndex + 1)
            % galleryImages.length;

        openLightbox(currentImageIndex);

    }

    function previousImage() {

        currentImageIndex =
            (currentImageIndex - 1
            + galleryImages.length)
            % galleryImages.length;

        openLightbox(currentImageIndex);

    }

    galleryImages.forEach((image, index) => {

        image.style.cursor = "zoom-in";

        image.addEventListener("click", () => {
            openLightbox(index);
        });

    });

    $(".lightbox-close").addEventListener(
        "click",
        closeLightbox
    );

    $(".lightbox-next").addEventListener(
        "click",
        nextImage
    );

    $(".lightbox-prev").addEventListener(
        "click",
        previousImage
    );

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    document.addEventListener("keydown", event => {

        if (!lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            nextImage();
        }

        if (event.key === "ArrowLeft") {
            previousImage();
        }

    });


    /* =====================================================
       9. EXPERIENCE VIDEO MODAL
       ===================================================== */

    const watchButton = $(".watch-button");

    const videoModal = document.createElement("div");

    videoModal.className = "video-modal";

    videoModal.innerHTML = `
        <div class="video-modal-content">

            <button class="video-modal-close"
                    aria-label="Close">×</button>

            <div class="video-placeholder">

                <div class="video-placeholder-icon">
                    ▶
                </div>

                <h2>Discover Afghanistan</h2>

                <p>
                    Mountains, history, culture
                    and unforgettable journeys.
                </p>

            </div>

        </div>
    `;

    document.body.appendChild(videoModal);

    if (watchButton) {

        watchButton.addEventListener("click", event => {

            event.preventDefault();

            videoModal.classList.add("active");

        });

    }

    $(".video-modal-close").addEventListener(
        "click",
        () => {
            videoModal.classList.remove("active");
        }
    );

    videoModal.addEventListener("click", event => {

        if (event.target === videoModal) {
            videoModal.classList.remove("active");
        }

    });


    /* =====================================================
       10. DESTINATION SEARCH & FILTER
       ===================================================== */

    const destinationGrid = $(".destination-grid");

    if (destinationGrid) {

        const cards = $$(".destination-card");

        const filterWrapper =
            document.createElement("div");

        filterWrapper.className =
            "destination-filters";

        filterWrapper.innerHTML = `
            <button class="filter-btn active"
                    data-filter="all">
                All Places
            </button>

            <button class="filter-btn"
                    data-filter="bamyan">
                Bamyan
            </button>

            <button class="filter-btn"
                    data-filter="panjshir">
                Panjshir
            </button>

            <button class="filter-btn"
                    data-filter="badakhshan">
                Badakhshan
            </button>

            <button class="filter-btn"
                    data-filter="herat">
                Herat
            </button>

            <button class="filter-btn"
                    data-filter="nuristan">
                Nuristan
            </button>
        `;

        destinationGrid.before(filterWrapper);

        cards.forEach(card => {

            const title = $("h3", card);

            const location = $(
                ".destination-info > span",
                card
            );

            const searchableText = (
                title?.textContent + " " +
                location?.textContent
            ).toLowerCase();

            card.dataset.category =
                searchableText.includes("bamyan")
                    ? "bamyan"
                : searchableText.includes("panjshir")
                    ? "panjshir"
                : searchableText.includes("badakhshan")
                    ? "badakhshan"
                : searchableText.includes("herat")
                    ? "herat"
                : searchableText.includes("nuristan")
                    ? "nuristan"
                : "other";

        });

        filterWrapper
            .querySelectorAll(".filter-btn")
            .forEach(button => {

                button.addEventListener("click", () => {

                    const filter =
                        button.dataset.filter;

                    filterWrapper
                        .querySelectorAll(".filter-btn")
                        .forEach(btn => {
                            btn.classList.remove("active");
                        });

                    button.classList.add("active");

                    cards.forEach(card => {

                        const match =
                            filter === "all" ||
                            card.dataset.category === filter;

                        card.classList.toggle(
                            "filter-hidden",
                            !match
                        );

                    });

                });

            });

    }


    /* =====================================================
       11. TOUR FILTERS
       ===================================================== */

    const tourGrid = $(".tour-grid");

    if (tourGrid) {

        const tours = $$(".tour-card");

        const tourFilter =
            document.createElement("div");

        tourFilter.className = "tour-filters";

        tourFilter.innerHTML = `
            <button class="tour-filter-btn active"
                    data-filter="all">
                All Tours
            </button>

            <button class="tour-filter-btn"
                    data-filter="nature">
                Nature
            </button>

            <button class="tour-filter-btn"
                    data-filter="culture">
                Culture
            </button>

            <button class="tour-filter-btn"
                    data-filter="history">
                History
            </button>
        `;

        tourGrid.before(tourFilter);

        tours.forEach(tour => {

            const text = tour.textContent.toLowerCase();

            if (text.includes("bamyan")) {
                tour.dataset.category = "culture";
            } else if (text.includes("panjshir")) {
                tour.dataset.category = "nature";
            } else if (text.includes("herat")) {
                tour.dataset.category = "history";
            } else {
                tour.dataset.category = "other";
            }

        });

        tourFilter
            .querySelectorAll(".tour-filter-btn")
            .forEach(button => {

                button.addEventListener("click", () => {

                    const filter =
                        button.dataset.filter;

                    tourFilter
                        .querySelectorAll(".tour-filter-btn")
                        .forEach(btn => {
                            btn.classList.remove("active");
                        });

                    button.classList.add("active");

                    tours.forEach(tour => {

                        const match =
                            filter === "all" ||
                            tour.dataset.category === filter;

                        tour.classList.toggle(
                            "filter-hidden",
                            !match
                        );

                    });

                });

            });

    }


    /* =====================================================
       12. NEWSLETTER FORM
       ===================================================== */

    const newsletterForm = $(".newsletter-form");

    if (newsletterForm) {

        newsletterForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();

                const input = $(
                    'input[type="email"]',
                    newsletterForm
                );

                const email = input.value.trim();

                if (!email) {

                    showToast(
                        "Please enter your email address."
                    );

                    return;

                }

                if (!input.checkValidity()) {

                    showToast(
                        "Please enter a valid email."
                    );

                    input.reportValidity();

                    return;

                }

                showToast(
                    "Thank you for subscribing!"
                );

                newsletterForm.reset();

            }
        );

    }


    /* =====================================================
       13. TOAST NOTIFICATION
       ===================================================== */

    function showToast(message) {

        let toast = $(".site-toast");

        if (!toast) {

            toast = document.createElement("div");

            toast.className = "site-toast";

            document.body.appendChild(toast);

        }

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toast.hideTimer);

        toast.hideTimer = setTimeout(() => {

            toast.classList.remove("show");

        }, 3500);

    }


    /* =====================================================
       14. BACK TO TOP BUTTON
       ===================================================== */

    const backToTop = document.createElement("button");

    backToTop.className = "back-to-top";

    backToTop.innerHTML = "↑";

    backToTop.setAttribute(
        "aria-label",
        "Back to top"
    );

    document.body.appendChild(backToTop);

    window.addEventListener("scroll", () => {

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 500
        );

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* =====================================================
       15. HERO PARALLAX
       ===================================================== */

    const hero = $(".hero");
    const heroBackground = $(".hero-background");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        hero &&
        heroBackground &&
        !reduceMotion
    ) {

        window.addEventListener(
            "scroll",
            () => {

                const scrollPosition =
                    window.scrollY;

                if (
                    scrollPosition <
                    hero.offsetHeight
                ) {

                    heroBackground.style.transform =
                        `translateY(${scrollPosition * 0.18}px)`;

                }

            },
            { passive: true }
        );

    }


    /* =====================================================
       16. SMOOTH INTERNAL LINKS
       ===================================================== */

    $$('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const href =
                link.getAttribute("href");

            if (
                !href ||
                href === "#" ||
                href.length < 2
            ) {
                return;
            }

            const target = $(href);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reduceMotion
                    ? "auto"
                    : "smooth",
                block: "start"
            });

        });

    });


    /* =====================================================
       17. IMAGE LOADING EFFECT
       ===================================================== */

    $$("img").forEach(image => {

        image.addEventListener("load", () => {

            image.classList.add("image-loaded");

        });

        if (image.complete) {
            image.classList.add("image-loaded");
        }

    });


    /* =====================================================
       18. CURRENT YEAR
       ===================================================== */

    const copyright = $(
        ".footer-bottom p"
    );

    if (copyright) {

        copyright.textContent =
            `© ${new Date().getFullYear()} Afghanistan Travel. All rights reserved.`;

    }


    /* =====================================================
       FINISHED
       ===================================================== */

    console.log(
        "AFGHANVISTA website initialized successfully."
    );

});