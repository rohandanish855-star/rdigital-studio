/* =========================================
   LUXORA — COMPLETE INTERACTIVE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. PAGE LOADER
    // =====================================

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("hide");
        }, 1500);
    });

    // Fallback in case page is already loaded
    if (document.readyState === "complete") {
        setTimeout(() => {
            loader?.classList.add("hide");
        }, 1500);
    }


    // =====================================
    // 2. NAVBAR SCROLL EFFECT
    // =====================================

    const navbar = document.getElementById("navbar");

    function updateNavbar() {
        if (!navbar) return;

        navbar.classList.toggle("scrolled", window.scrollY > 50);
    }

    window.addEventListener("scroll", updateNavbar);
    updateNavbar();


    // =====================================
    // 3. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function closeMenu() {
        menuToggle?.classList.remove("active");
        navLinks?.classList.remove("active");
        menuToggle?.setAttribute("aria-expanded", "false");
    }

    menuToggle?.addEventListener("click", () => {

        const isOpen = navLinks?.classList.toggle("active");

        menuToggle.classList.toggle("active", Boolean(isOpen));
        menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));

    });

    navLinks?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });


    // =====================================
    // 4. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(
        ".about-heading, .about-text, .stat, " +
        ".section-heading, .property-card, " +
        ".experience-content, .contact-grid, " +
        ".gallery-item, .section-label"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // =====================================
    // 5. PROPERTY CARD STAGGER
    // =====================================

    document.querySelectorAll(".property-card").forEach((card, index) => {
        card.style.transitionDelay = `${index * 100}ms`;
    });


    // =====================================
    // 6. PROPERTY SEARCH & FILTER SYSTEM
    // =====================================

    const propertySearch = document.getElementById("propertySearch");
    const typeFilter = document.getElementById("typeFilter");
    const priceFilter = document.getElementById("priceFilter");
    const resetFilters = document.getElementById("resetFilters");

    const propertyCards = document.querySelectorAll(".property-card");
    const propertyResults = document.getElementById("propertyResults");
    const noProperties = document.getElementById("noProperties");

    function filterProperties() {

        const searchValue = propertySearch?.value.trim().toLowerCase() || "";
        const selectedType = typeFilter?.value || "all";
        const selectedPrice = priceFilter?.value || "all";

        const maxPrice = selectedPrice === "all"
            ? Infinity
            : Number(selectedPrice);

        let visibleCount = 0;

        propertyCards.forEach(card => {

            const location = (card.dataset.location || "").toLowerCase();
            const type = (card.dataset.type || "").toLowerCase();
            const price = Number(card.dataset.price) || 0;

            const title = card.querySelector("h3")?.textContent.toLowerCase() || "";

            const matchesSearch =
                location.includes(searchValue) ||
                title.includes(searchValue);

            const matchesType =
                selectedType === "all" || type === selectedType;

            const matchesPrice = price <= maxPrice;

            const isVisible =
                matchesSearch && matchesType && matchesPrice;

            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }

        });

        if (propertyResults) {

            propertyResults.textContent =
                `Showing ${visibleCount} of ${propertyCards.length} properties`;

        }

        if (noProperties) {
            noProperties.hidden = visibleCount !== 0;
        }

    }

    propertySearch?.addEventListener("input", filterProperties);
    typeFilter?.addEventListener("change", filterProperties);
    priceFilter?.addEventListener("change", filterProperties);

    resetFilters?.addEventListener("click", () => {

        if (propertySearch) propertySearch.value = "";
        if (typeFilter) typeFilter.value = "all";
        if (priceFilter) priceFilter.value = "all";

        filterProperties();

    });

    filterProperties();


    // =====================================
    // 7. ACTIVE NAVIGATION
    // =====================================

    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(".nav-links a[href^='#']");

    if ("IntersectionObserver" in window) {

        const activeObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const activeId = entry.target.id;

                    navigationLinks.forEach(link => {

                        const isActive = link.getAttribute("href") === `#${activeId}`;

                        link.classList.toggle("active", isActive);

                    });

                }

            });

        }, {
            rootMargin: "-35% 0px -55% 0px"
        });

        sections.forEach(section => {
            activeObserver.observe(section);
        });

    }


    // =====================================
    // 8. ANIMATED STATISTICS
    // =====================================

    const stats = document.querySelectorAll(".stat h3");

    function animateCounter(element) {

        if (element.dataset.animated === "true") return;

        element.dataset.animated = "true";

        const originalText = element.textContent.trim();
        const number = parseFloat(originalText.replace(/[^\d.]/g, ""));

        if (!Number.isFinite(number)) return;

        const suffix = originalText.replace(/[\d.]/g, "");
        const duration = 1600;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);
            const currentNumber = number * eased;

            const displayNumber = Number.isInteger(number)
                ? Math.floor(currentNumber)
                : currentNumber.toFixed(1);

            element.textContent = displayNumber + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = originalText;
            }

        }

        requestAnimationFrame(updateCounter);

    }

    if ("IntersectionObserver" in window) {

        const statsObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.5
        });

        stats.forEach(stat => {
            statsObserver.observe(stat);
        });

    }


    // =====================================
    // 9. GALLERY LIGHTBOX
    // =====================================

    const galleryItems = document.querySelectorAll(".gallery-item");
    const galleryLightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeGallery = document.getElementById("closeGallery");

    let lastFocusedElement = null;

    function openLightbox(image) {

        if (!galleryLightbox || !lightboxImage) return;

        lastFocusedElement = image;

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt || "Gallery image";

        galleryLightbox.classList.add("active");
        document.body.classList.add("no-scroll");

        closeGallery?.focus();

    }

    function closeLightbox() {

        if (!galleryLightbox) return;

        galleryLightbox.classList.remove("active");
        document.body.classList.remove("no-scroll");

        if (lightboxImage) {
            lightboxImage.src = "";
        }

        lastFocusedElement?.focus();

    }

    galleryItems.forEach(item => {

        item.setAttribute("tabindex", "0");
        item.setAttribute("role", "button");
        item.setAttribute("aria-label", "Open gallery image");

        const image = item.querySelector("img");

        item.addEventListener("click", () => {
            if (image) openLightbox(image);
        });

        item.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();

                if (image) openLightbox(image);
            }

        });

    });

    closeGallery?.addEventListener("click", closeLightbox);

    galleryLightbox?.addEventListener("click", event => {

        if (event.target === galleryLightbox) {
            closeLightbox();
        }

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            galleryLightbox?.classList.contains("active")
        ) {
            closeLightbox();
        }

    });


    // =====================================
    // 10. CONTACT DEMO FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    contactForm?.addEventListener("submit", event => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        if (formMessage) {

            formMessage.textContent =
                "Thank you! This is a demo inquiry form. No message has been sent.";

        }

        contactForm.reset();

    });


    // =====================================
    // 11. IMAGE LOADING FALLBACK
    // =====================================

    document.querySelectorAll(".gallery-item img").forEach(image => {

        image.addEventListener("error", () => {
            image.style.opacity = "0.3";
        });

    });


    console.log("LUXORA website initialized successfully.");

});