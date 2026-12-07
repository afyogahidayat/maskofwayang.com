
document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".carousel-card");

    const prevButton = document.querySelector(".prev");
    const nextButton = document.querySelector(".next");

    const currentSlide = document.querySelector(".current-slide");

    let activeIndex = 0;

    // =================================
    // OPENING INTRO
    // =================================

    const introScreen = document.querySelector(".intro-screen");

    if (introScreen) {
        setTimeout(() => {
            introScreen.classList.add("hide");
        }, 3500);
    }

    // =================================
    // UPDATE CAROUSEL
    // =================================

    function updateCarousel() {

        cards.forEach((card, index) => {
            card.classList.remove("active");

            if (index === activeIndex) {
                card.classList.add("active");
            }
        });

        if (currentSlide) {
            currentSlide.textContent =
                String(activeIndex + 1).padStart(2, "0");
        }
    }

    // =================================
    // TOMBOL NEXT
    // =================================

    if (nextButton) {
        nextButton.addEventListener("click", () => {

            activeIndex++;

            if (activeIndex >= cards.length) {
                activeIndex = 0;
            }

            updateCarousel();
        });
    }

    // =================================
    // TOMBOL PREVIOUS
    // =================================

    if (prevButton) {
        prevButton.addEventListener("click", () => {

            activeIndex--;

            if (activeIndex < 0) {
                activeIndex = cards.length - 1;
            }

            updateCarousel();
        });
    }

    // =================================
    // KLIK KARTU SAMPING
    // =================================

    cards.forEach((card, index) => {

        card.addEventListener("click", (event) => {

            if (event.target.closest(".learn-more")) {
                return;
            }

            if (index !== activeIndex) {
                activeIndex = index;
                updateCarousel();
            }
        });
    });

    // =================================
    // TOMBOL KEYBOARD
    // =================================

    document.addEventListener("keydown", (event) => {

        if (event.key === "ArrowRight" && nextButton) {
            nextButton.click();
        }

        if (event.key === "ArrowLeft" && prevButton) {
            prevButton.click();
        }
    });

    // =================================
    // STORIES BEHIND THE MASK
    // =================================

    const aboutSection = document.querySelector(".about");

    if (aboutSection) {

        const aboutObserver = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    aboutSection.classList.add("show");

                    aboutObserver.unobserve(aboutSection);
                }

            });

        }, {
            threshold: 0.3
        });

        aboutObserver.observe(aboutSection);
    }

    // =================================
    // INITIALIZE
    // =================================

    updateCarousel();

});
