document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       STICKY NAVBAR + GLASS EFFECT
    ===================================== */

    const header = document.getElementById("siteHeader");

    const handleNavbarScroll = () => {
        if (window.scrollY > 35) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };

    window.addEventListener("scroll", handleNavbarScroll, {
        passive: true
    });

    handleNavbarScroll();


    /* =====================================
       SCROLL REVEAL ANIMATIONS
    ===================================== */

    const revealElements = document.querySelectorAll("[data-reveal]");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach((element, index) => {

            element.style.transitionDelay = `${index * 100}ms`;

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("revealed");
        });

    }


  /* =========================================
   TAVORYN NAVIGATION INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const header = document.getElementById("siteHeader");

    const drawerElement = document.getElementById("mainNavigation");

    const drawer = bootstrap.Offcanvas.getOrCreateInstance(
        drawerElement
    );


    /* =====================================
       NAVBAR SCROLL STATE
    ===================================== */

    const updateHeader = () => {

        header.classList.toggle(
            "scrolled",
            window.scrollY > 35
        );

    };

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    /* =====================================
       DESKTOP MEGA MENU
    ===================================== */

    const servicesDropdown = document.querySelector(
        ".services-dropdown"
    );

    const servicesToggle = servicesDropdown?.querySelector(
        ".desktop-services-link"
    );

    const megaDropdown = servicesDropdown
        ? bootstrap.Dropdown.getOrCreateInstance(servicesToggle)
        : null;


    if (servicesDropdown && window.matchMedia("(min-width: 992px)").matches) {

        let closeTimer;

        servicesDropdown.addEventListener("mouseenter", () => {

            clearTimeout(closeTimer);

            megaDropdown.show();

        });


        servicesDropdown.addEventListener("mouseleave", () => {

            closeTimer = setTimeout(() => {

                megaDropdown.hide();

            }, 220);

        });

    }


    /* =====================================
       CLOSE DRAWER AFTER NAVIGATION
    ===================================== */

    const drawerLinks = drawerElement.querySelectorAll(
        'a[href]:not(.dropdown-toggle)'
    );

    drawerLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (window.innerWidth < 992) {

                drawer.hide();

            }

        });

    });


    /* =====================================
       MOBILE BOTTOM NAV ACTIVE STATE
    ===================================== */

    const bottomLinks = document.querySelectorAll(
        ".bottom-nav-item[href]"
    );

    bottomLinks.forEach(link => {

        link.addEventListener("click", () => {

            bottomLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });


    /* =====================================
       MORE BUTTON
    ===================================== */

    const moreButton = document.querySelector(".bottom-more-btn");

    moreButton?.addEventListener("click", () => {

        moreButton.classList.add("active");

    });

    drawerElement.addEventListener("hidden.bs.offcanvas", () => {

        moreButton?.classList.remove("active");

    });

});


    /* =====================================
       ACTIVE NAVIGATION LINK
    ===================================== */

    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (link.getAttribute("href") === "#home") {

                navLinks.forEach(item => item.classList.remove("active"));

                link.classList.add("active");

            }

        });

    });

});


/* =========================================
   TAVORYN WHO WE WORK WITH CAROUSEL
========================================= */

(() => {

    const track = document.getElementById("whoCarouselTrack");
    const viewport = document.querySelector(".who-carousel-viewport");
    const nextBtn = document.querySelector(".who-next");
    const prevBtn = document.querySelector(".who-prev");

    const currentDisplay = document.getElementById("whoCurrent");
    const totalDisplay = document.getElementById("whoTotal");
    const progress = document.getElementById("whoProgress");

    if (!track || !viewport || !nextBtn || !prevBtn) return;

    const cards = [...track.querySelectorAll(".who-image-card")];

    let currentIndex = 0;
    let cardStep = 0;
    let maxOffset = 0;

    const getGap = () => {
        const styles = getComputedStyle(track);
        return parseFloat(styles.columnGap || styles.gap) || 0;
    };

    function calculateDimensions() {

        if (!cards.length) return;

        cardStep = cards[0].getBoundingClientRect().width + getGap();

        maxOffset = Math.max(
            0,
            track.scrollWidth - viewport.clientWidth
        );

        updateCarousel();

    }

    function updateCarousel() {

        const offset = Math.min(
            currentIndex * cardStep,
            maxOffset
        );

        track.style.transform = `translate3d(-${offset}px, 0, 0)`;

        // Update controls
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = offset >= maxOffset - 1;

        // Update counter
        if (currentDisplay) {
            currentDisplay.textContent =
                String(currentIndex + 1).padStart(2, "0");
        }

        // Update progress
        if (progress) {
            const percentage =
                ((currentIndex + 1) / cards.length) * 100;

            progress.style.width = `${percentage}%`;
        }

    }

    function nextSlide() {

        if (currentIndex * cardStep >= maxOffset - 1) return;

        currentIndex++;
        updateCarousel();

    }

    function previousSlide() {

        if (currentIndex <= 0) return;

        currentIndex--;
        updateCarousel();

    }

    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", previousSlide);

    // TOUCH SWIPE SUPPORT

    let touchStartX = 0;
    let touchEndX = 0;

    viewport.addEventListener("touchstart", event => {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    viewport.addEventListener("touchend", event => {

        touchEndX = event.changedTouches[0].screenX;

        const distance = touchStartX - touchEndX;

        if (Math.abs(distance) < 45) return;

        if (distance > 0) {
            nextSlide();
        } else {
            previousSlide();
        }

    }, { passive: true });

    // KEYBOARD ACCESSIBILITY

    viewport.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") nextSlide();
        if (event.key === "ArrowLeft") previousSlide();

    });

    viewport.tabIndex = 0;

    // HANDLE RESIZING

    let resizeTimer;

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {
            calculateDimensions();
        }, 150);

    });

    // IMAGE LOADING AND INITIALIZATION

    Promise.all(
        cards.map(card => {

            const img = card.querySelector("img");

            if (!img || img.complete) return Promise.resolve();

            return new Promise(resolve => {
                img.addEventListener("load", resolve, { once: true });
                img.addEventListener("error", resolve, { once: true });
            });

        })
    ).then(calculateDimensions);

    if (totalDisplay) {
        totalDisplay.textContent =
            String(cards.length).padStart(2, "0");
    }

    calculateDimensions();

})();

/* =========================================
   TAVORYN — SECTION REVEAL ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const revealItems = document.querySelectorAll("[data-tav-reveal]");

    if (!("IntersectionObserver" in window)) {
        revealItems.forEach(item => {
            item.classList.add("tav-revealed");
        });
        return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("tav-revealed");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
    });

    revealItems.forEach((item, index) => {
        // Small stagger without creating long animation delays.
        item.style.transitionDelay = `${Math.min(index % 4, 3) * 75}ms`;
        revealObserver.observe(item);
    });
});

/* =========================================
   TAVORYN — SECTION REVEAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const revealItems = document.querySelectorAll("[data-tav-reveal]");

    if (!("IntersectionObserver" in window)) {
        revealItems.forEach(item => {
            item.classList.add("tav-revealed");
        });
        return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add("tav-revealed");
            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
    });

    revealItems.forEach((item, index) => {
        item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
        revealObserver.observe(item);
    });
});

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       FAQ ACCORDION
    ===================================== */

    const faqItems = document.querySelectorAll(".tav-faq-item");

    faqItems.forEach(function (item) {
        const button = item.querySelector(".tav-faq-question");

        button.addEventListener("click", function () {
            const isOpen = item.classList.contains("is-open");

            // Close the other questions in this column.
            const column = item.closest(".tav-faq-column");

            column.querySelectorAll(".tav-faq-item").forEach(function (other) {
                other.classList.remove("is-open");

                const otherButton = other.querySelector(".tav-faq-question");
                otherButton.setAttribute("aria-expanded", "false");
            });

            // Toggle the selected question.
            if (!isOpen) {
                item.classList.add("is-open");
                button.setAttribute("aria-expanded", "true");
            }
        });
    });


    /* =====================================
       THREE-CARD AUTO-MOVING CAROUSEL
    ===================================== */

    const carousel = document.querySelector(".tav-explore-section");

    if (carousel) {
        const track = carousel.querySelector(".tav-carousel-track");
        const previousButton = carousel.querySelector(".tav-carousel-prev");
        const nextButton = carousel.querySelector(".tav-carousel-next");
        const progressBar = carousel.querySelector(".tav-carousel-progress-bar");

        const originalCards = Array.from(track.children);

        if (originalCards.length > 1) {

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            );

            let autoSlide;
            let isAnimating = false;
            let currentIndex = 0;

            // Duplicate cards for a continuous carousel.
            originalCards.forEach(function (card) {
                track.appendChild(card.cloneNode(true));
            });

            function getStepWidth() {
                const firstCard = track.querySelector(".tav-explore-card");
                const styles = window.getComputedStyle(track);
                const gap = parseFloat(styles.columnGap) || 0;

                return firstCard.getBoundingClientRect().width + gap;
            }

            function updateProgress() {
                const percentage = 100 / originalCards.length;

                progressBar.style.width = percentage + "%";
                progressBar.style.transform =
                    "translateX(" + (currentIndex * 100) + "%)";
            }

            function moveCarousel(direction) {
                if (isAnimating) return;

                isAnimating = true;

                const step = getStepWidth();

                if (direction === "next") {
                    currentIndex = (currentIndex + 1) % originalCards.length;

                    track.style.transition = "transform .65s ease";
                    track.style.transform = "translateX(-" + step + "px)";

                    window.setTimeout(function () {
                        track.appendChild(track.firstElementChild);

                        track.style.transition = "none";
                        track.style.transform = "translateX(0)";

                        updateProgress();
                        isAnimating = false;
                    }, 670);

                } else {
                    track.style.transition = "none";

                    track.insertBefore(
                        track.lastElementChild,
                        track.firstElementChild
                    );

                    track.style.transform = "translateX(-" + step + "px)";

                    // Force layout before starting the transition.
                    track.offsetHeight;

                    currentIndex =
                        (currentIndex - 1 + originalCards.length) %
                        originalCards.length;

                    track.style.transition = "transform .65s ease";
                    track.style.transform = "translateX(0)";

                    window.setTimeout(function () {
                        updateProgress();
                        isAnimating = false;
                    }, 670);
                }
            }

            function startAutoSlide() {
                stopAutoSlide();

                if (reducedMotion.matches) return;

                autoSlide = window.setInterval(function () {
                    moveCarousel("next");
                }, 4500);
            }

            function stopAutoSlide() {
                if (autoSlide) {
                    window.clearInterval(autoSlide);
                    autoSlide = null;
                }
            }

            nextButton.addEventListener("click", function () {
                moveCarousel("next");
                startAutoSlide();
            });

            previousButton.addEventListener("click", function () {
                moveCarousel("previous");
                startAutoSlide();
            });

            // Pause automatic movement while the user interacts.
            carousel.addEventListener("mouseenter", stopAutoSlide);
            carousel.addEventListener("mouseleave", startAutoSlide);

            carousel.addEventListener("focusin", stopAutoSlide);
            carousel.addEventListener("focusout", startAutoSlide);

            reducedMotion.addEventListener("change", startAutoSlide);

            window.addEventListener("resize", function () {
                track.style.transition = "none";
                track.style.transform = "translateX(0)";
            });

            updateProgress();
            startAutoSlide();
        }
    }

});
