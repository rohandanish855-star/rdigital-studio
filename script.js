/* =========================================
   RD DIGITAL — INTERACTIVE WEBSITE
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. LOADING SCREEN
    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("hide");
        }, 900);
    });

    // Fallback: loader hide even if a resource loads slowly
    setTimeout(() => {
        loader?.classList.add("hide");
    }, 3500);


    // 2. MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-links a");

    function closeMenu() {
        menuToggle?.classList.remove("active");
        navLinks?.classList.remove("active");
        document.body.classList.remove("menu-open");
        menuToggle?.setAttribute("aria-expanded", "false");
    }

    menuToggle?.addEventListener("click", () => {
        const isOpen = navLinks?.classList.toggle("active");

        menuToggle.classList.toggle("active", Boolean(isOpen));
        document.body.classList.toggle("menu-open", Boolean(isOpen));
        menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
    });

    navItems.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });


    // 3. NAVBAR SCROLL EFFECT
    const navbar = document.querySelector(".navbar");

    function updateNavbar() {
        navbar?.classList.toggle("scrolled", window.scrollY > 40);
    }

    window.addEventListener("scroll", updateNavbar, { passive: true });
    updateNavbar();


    // 4. SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // 5. CURSOR GLOW (DESKTOP ONLY)
    const cursorGlow = document.getElementById("cursorGlow");

    if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("mousemove", event => {
            cursorGlow.style.left = `${event.clientX}px`;
            cursorGlow.style.top = `${event.clientY}px`;
        }, { passive: true });
    } else if (cursorGlow) {
        cursorGlow.style.display = "none";
    }


    // 6. SERVICE CARD HOVER EFFECT
    const serviceCards = document.querySelectorAll(".service-card");

    serviceCards.forEach(card => {
        card.addEventListener("mousemove", event => {
            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.background = `
                radial-gradient(
                    circle at ${x}px ${y}px,
                    rgba(69,185,255,.12),
                    rgba(16,23,37,.95) 65%
                )
            `;
        });

        card.addEventListener("mouseleave", () => {
            card.style.background = "";
        });
    });


    // 7. PORTFOLIO CARD TILT EFFECT
    const workCards = document.querySelectorAll(".work-card");

    if (window.matchMedia("(pointer: fine)").matches) {
        workCards.forEach(card => {
            card.addEventListener("mousemove", event => {
                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateY = ((x - centerX) / centerX) * 2;
                const rotateX = ((centerY - y) / centerY) * 2;

                card.style.transform =
                    `translateY(-6px) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });
        });
    }


    // 8. CURRENT YEAR
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // 9. CLOSE MOBILE MENU WHEN RESIZING TO DESKTOP
    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            closeMenu();
        }
    });


    // 10. CONSOLE MESSAGE
    console.log(
        "%cRD DIGITAL",
        "color:#45b9ff;font-size:25px;font-weight:bold;"
    );

    console.log(
        "%cCreative Digital Experiences.",
        "color:#98a5ba;font-size:12px;"
    );

});