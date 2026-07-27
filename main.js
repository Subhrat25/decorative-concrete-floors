/*
=====================================================
Decorative Concrete Floors
main.js
=====================================================
*/

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       AOS Animation
    ===================================== */
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 1000,
            once: true,
            easing: "ease-in-out"
        });
    }

    /* =====================================
       Mobile Navigation
    ===================================== */
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menuBtn && mobileMenu) {

        menuBtn.addEventListener("click", function () {

            mobileMenu.classList.toggle("hidden");

            const icon = menuBtn.querySelector("i");

            if (icon) {

                if (mobileMenu.classList.contains("hidden")) {
                    icon.classList.remove("fa-times");
                    icon.classList.add("fa-bars");
                } else {
                    icon.classList.remove("fa-bars");
                    icon.classList.add("fa-times");
                }

            }

        });

        mobileMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                mobileMenu.classList.add("hidden");

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-times");
                    icon.classList.add("fa-bars");
                }

            });

        });

    }

    /* =====================================
       Sticky Header
    ===================================== */

    const header = document.querySelector("header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 40) {

            header.classList.add(
                "shadow-xl",
                "backdrop-blur-lg"
            );

        } else {

            header.classList.remove(
                "shadow-xl",
                "backdrop-blur-lg"
            );

        }

    }

    updateHeader();

    window.addEventListener("scroll", updateHeader);

    /* =====================================
       Smooth Scroll
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

    /* =====================================
       Active Navigation
    ===================================== */

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("nav a").forEach(function (link) {

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add(
                "text-amber-400",
                "font-semibold"
            );

        }

    });

    /* =====================================
       Animated Counters
    ===================================== */

    const counters = document.querySelectorAll(".counter");

    if (counters.length > 0) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    if (entry.target.dataset.loaded) return;

                    entry.target.dataset.loaded = true;

                    const counter = entry.target;

                    const target =
                        parseInt(counter.dataset.target) || 0;

                    let current = 0;

                    const increment = Math.ceil(target / 100);

                    function animate() {

                        current += increment;

                        if (current >= target) {

                            counter.innerText = target;

                            return;

                        }

                        counter.innerText = current;

                        requestAnimationFrame(animate);

                    }

                    animate();

                });

            },

            {
                threshold: 0.4
            }

        );

        counters.forEach(function (counter) {

            observer.observe(counter);

        });

    }

    /* =====================================
       FAQ Accordion
    ===================================== */

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".faq-question");

        const answer = item.querySelector(".faq-answer");

        if (!question || !answer) return;

        answer.style.display = "none";

        question.addEventListener("click", function () {

            const isOpen =
                answer.style.display === "block";

            faqItems.forEach(function (faq) {

                const a =
                    faq.querySelector(".faq-answer");

                if (a) {

                    a.style.display = "none";

                }

            });

            if (!isOpen) {

                answer.style.display = "block";

            }

        });

    });

    /* =====================================
       Scroll To Top
    ===================================== */

    const scrollTopBtn =
        document.getElementById("scrollTop");

    if (scrollTopBtn) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {

                scrollTopBtn.classList.remove("hidden");

            } else {

                scrollTopBtn.classList.add("hidden");

            }

        });

        scrollTopBtn.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

    /* =====================================
       Swiper Slider
    ===================================== */

    if (
        typeof Swiper !== "undefined" &&
        document.querySelector(".swiper")
    ) {

        new Swiper(".swiper", {

            loop: true,

            speed: 800,

            autoplay: {

                delay: 3500,

                disableOnInteraction: false

            },

            pagination: {

                el: ".swiper-pagination",

                clickable: true

            },

            navigation: {

                nextEl: ".swiper-button-next",

                prevEl: ".swiper-button-prev"

            },

            breakpoints: {

                320: {

                    slidesPerView: 1,

                    spaceBetween: 20

                },

                768: {

                    slidesPerView: 2,

                    spaceBetween: 25

                },

                1200: {

                    slidesPerView: 3,

                    spaceBetween: 30

                }

            }

        });

    }

    /* =====================================
       Contact Form Validation
    ===================================== */

    const contactForm = document.querySelector("form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (e) {

            let valid = true;

            const requiredFields =
                contactForm.querySelectorAll("[required]");

            requiredFields.forEach(function (field) {

                field.style.borderColor = "";

                if (field.value.trim() === "") {

                    valid = false;

                    field.style.borderColor = "#dc2626";

                }

            });

            const email =
                contactForm.querySelector(
                    'input[type="email"]'
                );

            if (email && email.value !== "") {

                const emailRegex =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!emailRegex.test(email.value)) {

                    valid = false;

                    email.style.borderColor = "#dc2626";

                }

            }

            if (!valid) {

                e.preventDefault();

                alert(
                    "Please complete all required fields correctly."
                );

            }

        });

    }

    /* =====================================
       Lazy Loading Images
    ===================================== */

    const lazyImages =
        document.querySelectorAll("img[data-src]");

    if (lazyImages.length > 0) {

        const imageObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    const img = entry.target;

                    img.src = img.dataset.src;

                    img.removeAttribute("data-src");

                    observer.unobserve(img);

                });

            }

        );

        lazyImages.forEach(function (img) {

            imageObserver.observe(img);

        });

    }

    /* =====================================
       Current Year
    ===================================== */

    const year = document.getElementById("currentYear");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

});