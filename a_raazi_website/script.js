
// A. RAAZI — Premium Restaurant Website

// 1. OPENING LOADER
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(() => loader.classList.add("hide"), 1500);
    }
});


// 2. IMAGE PATHS
const originalPhotos = {
    beefYakhni: "images/allah_raazi_original_menu_photos/Biryani/beef-hyderabadi-yakhni-biryani.jpg",
    beefBiryani: "images/allah_raazi_original_menu_photos/Biryani/beef-biryani.jpg",
    raita: "images/allah_raazi_original_menu_photos/Extras/raita-1.jpg",

    sevenUp500: "images/allah_raazi_original_menu_photos/Beverages/7up-500ml.jpg",
    sevenUp1000: "images/allah_raazi_original_menu_photos/Beverages/7up-1-litre.jpg",
    pepsi1000: "images/allah_raazi_original_menu_photos/Beverages/pepsi-1-litre.jpg",
    pepsi1500: "images/allah_raazi_original_menu_photos/Beverages/pepsi-1-5-litre.jpg",
    sting300: "images/allah_raazi_original_menu_photos/Beverages/sting-berry-blast-300ml.jpg",
    sting500: "images/allah_raazi_original_menu_photos/Beverages/sting-berry-blast-500ml.jpg",
    stingCan: "images/allah_raazi_original_menu_photos/Beverages/sting-berry-blast-can-250ml.jpg",

    // NEW MENU PHOTOS
    chickenBiryani: "images/menu_photos/chicken_biryani.jpg",
    alooChana: "images/menu_photos/aloo_chana_biryani.jpg",
    chickenRice: "images/menu_photos/chicken_basmati.jpg",
    chickenDeg: "images/menu_photos/chicken_biryani.jpg",

    beefQorma: "images/menu_photos/beef_qorma.jpg",
    chickenQorma: "images/menu_photos/chicken_qorma.jpg",
    chickenWhiteQorma: "images/menu_photos/chicken_white_qorma.jpg",

    zarda: "images/menu_photos/achari_zarda.jpg",
    labShireen: "images/menu_photos/lab_e_shireen.jpg",
    doodhDulari: "images/menu_photos/doodh_dulari.jpg",
    gajarHalwa: "images/menu_photos/gajar_ka_halwa.jpg",
    kheer: "images/menu_photos/kheer.jpg",

    salad: "images/menu_photos/salad.jpg",
    shamiKabab: "images/menu_photos/shami_kabab.jpg",

    sevenUp1500: "images/menu_photos/7up_1_5_litre.jpg",
    sevenUp2250: "images/menu_photos/7up_2_25_litre.jpg",
    regularDrink: "images/menu_photos/regular_cold_drink.jpg"
};


// 3. MENU DATABASE
const menuItems = [

    // BIRYANI & PORTIONS
    {
        name: "Beef Biryani",
        category: "biryani",
        label: "SIGNATURE BIRYANI",
        description: "Fragrant basmati rice layered with succulent beef pieces and traditional spices.",
        image: originalPhotos.beefBiryani,
        prices: [["Per Plate", 140], ["Full", 560], ["250g", 234], ["750g", 741]]
    },
    {
        name: "Hyderabadi Yakhni Biryani",
        category: "biryani",
        label: "SPECIAL YAKHNI BIRYANI",
        description: "Aromatic basmati rice cooked with tender beef and a rich blend of traditional spices.",
        image: originalPhotos.beefYakhni,
        prices: [["375g", 312], ["500g", 416], ["1kg", 832]]
    },
    {
        name: "Chicken Biryani",
        category: "biryani",
        label: "CLASSIC FAVOURITE",
        description: "A classic chicken biryani.",
        image: originalPhotos.chickenBiryani,
        prices: [["Per Plate", 130], ["Full", 520]]
    },
    {
        name: "Aloo Chana Biryani",
        category: "biryani",
        label: "TRADITIONAL",
        description: "Traditional aloo chana biryani.",
        image: originalPhotos.alooChana,
        prices: [["Per Plate", 70], ["Full", 280]]
    },
    {
        name: "Beef Basmati",
        category: "biryani",
        label: "PORTION MENU",
        description: "Beef basmati rice portions.",
        image: originalPhotos.beefBiryani,
        prices: [["250g", 180], ["500g", 360], ["750g", 540], ["1kg", 720]]
    },
    {
        name: "Chicken Basmati",
        category: "biryani",
        label: "PORTION MENU",
        description: "Chicken basmati rice portions.",
        image: originalPhotos.chickenRice,
        prices: [["250g", 140], ["500g", 280], ["750g", 420], ["1kg", 560]]
    },
    {
        name: "Aloo Chana",
        category: "biryani",
        label: "PORTION MENU",
        description: "Aloo chana rice portions.",
        image: originalPhotos.alooChana,
        prices: [["250g", 70], ["500g", 140], ["750g", 210], ["1kg", 280]]
    },

    // MINI DEG
    {
        name: "Beef Biryani Deg",
        category: "deg",
        label: "MINI DEG",
        description: "Mini deg for family occasions.",
        image: originalPhotos.beefBiryani,
        prices: [["1kg", 2600], ["1.5kg", 4000]]
    },
    {
        name: "Beef Biryani + Aloo Deg",
        category: "deg",
        label: "MINI DEG",
        description: "Beef biryani with aloo.",
        image: originalPhotos.beefBiryani,
        prices: [["1kg", 3000], ["1.5kg", 4500]]
    },
    {
        name: "Chicken Biryani Deg",
        category: "deg",
        label: "MINI DEG",
        description: "Chicken biryani mini deg.",
        image: originalPhotos.chickenDeg,
        prices: [["1kg", 2300], ["1.5kg", 3500]]
    },

    // PAKWAN & BULK
    {
        name: "Beef Hyderabadi Biryani",
        category: "pakwan",
        label: "PAKWAN & BULK",
        description: "Available for bulk orders.",
        image: originalPhotos.beefYakhni,
        prices: [["Per kg", 2300]]
    },
    {
        name: "Beef Biryani",
        category: "pakwan",
        label: "PAKWAN & BULK",
        description: "Traditional beef biryani.",
        image: originalPhotos.beefBiryani,
        prices: [["Per kg", 2300]]
    },
    {
        name: "Chicken Biryani",
        category: "pakwan",
        label: "PAKWAN & BULK",
        description: "Chicken biryani for gatherings.",
        image: originalPhotos.chickenBiryani,
        prices: [["Per kg", 1700]]
    },
    {
        name: "Aloo Chana Biryani",
        category: "pakwan",
        label: "PAKWAN & BULK",
        description: "Aloo chana biryani.",
        image: originalPhotos.alooChana,
        prices: [["Per kg", 1000]]
    },
    {
        name: "Beef Qorma",
        category: "pakwan",
        label: "PAKWAN & BULK",
        description: "Traditional beef qorma.",
        image: originalPhotos.beefQorma,
        prices: [["Per kg", 2000]]
    },
    {
        name: "Chicken Qorma",
        category: "pakwan",
        label: "PAKWAN & BULK",
        description: "Traditional chicken qorma.",
        image: originalPhotos.chickenQorma,
        prices: [["Per kg", 1400]]
    },
    {
        name: "Chicken White Qorma",
        category: "pakwan",
        label: "PAKWAN & BULK",
        description: "Chicken white qorma.",
        image: originalPhotos.chickenWhiteQorma,
        prices: [["Per kg", 1400]]
    },
    {
        name: "Achari Zarda",
        category: "pakwan",
        label: "SWEET DISH",
        description: "Traditional sweet rice.",
        image: originalPhotos.zarda,
        prices: [["Per kg", 1800]]
    },
    {
        name: "Lab-e-Shireen",
        category: "pakwan",
        label: "DESSERT",
        description: "Traditional creamy dessert.",
        image: originalPhotos.labShireen,
        prices: [["Per kg", 1300]]
    },
    {
        name: "Doodh Dulari",
        category: "pakwan",
        label: "DESSERT",
        description: "Traditional milk dessert.",
        image: originalPhotos.doodhDulari,
        prices: [["Per kg", 1400]]
    },
    {
        name: "Special Biryani",
        category: "pakwan",
        label: "PAKWAN & BULK",
        description: "Special biryani option.",
        image: originalPhotos.beefBiryani,
        prices: [["Per kg", 1300]]
    },
    {
        name: "Gajar Ka Halwa",
        category: "pakwan",
        label: "DESSERT",
        description: "Traditional carrot halwa.",
        image: originalPhotos.gajarHalwa,
        prices: [["Per kg", 1400]]
    },

    // BRAND BEVERAGES
    {
        name: "7UP",
        category: "beverages",
        label: "7UP",
        description: "7UP lemon-lime soft drink.",
        image: originalPhotos.sevenUp500,
        prices: [["500ml", 156]]
    },
    {
        name: "7UP",
        category: "beverages",
        label: "7UP",
        description: "7UP lemon-lime soft drink.",
        image: originalPhotos.sevenUp1000,
        prices: [["1 Litre", 234]]
    },
    {
        name: "7UP",
        category: "beverages",
        label: "7UP",
        description: "7UP lemon-lime soft drink.",
        image: originalPhotos.sevenUp1500,
        prices: [["1.5 Litre", 299]]
    },
    {
        name: "7UP",
        category: "beverages",
        label: "7UP",
        description: "7UP lemon-lime soft drink.",
        image: originalPhotos.sevenUp2250,
        prices: [["2.25 Litre", 377]]
    },
    {
        name: "Pepsi",
        category: "beverages",
        label: "PEPSI",
        description: "Pepsi cola soft drink.",
        image: originalPhotos.pepsi1000,
        prices: [["1 Litre", 234]]
    },
    {
        name: "Pepsi",
        category: "beverages",
        label: "PEPSI",
        description: "Pepsi cola soft drink.",
        image: originalPhotos.pepsi1500,
        prices: [["1.5 Litre", 299]]
    },
    {
        name: "Sting Berry Blast",
        category: "beverages",
        label: "STING",
        description: "Sting Berry Blast drink.",
        image: originalPhotos.sting300,
        prices: [["300ml", 130]]
    },
    {
        name: "Sting Berry Blast",
        category: "beverages",
        label: "STING",
        description: "Sting Berry Blast drink.",
        image: originalPhotos.sting500,
        prices: [["500ml", 182]]
    },
    {
        name: "Sting Berry Blast Can",
        category: "beverages",
        label: "STING",
        description: "Sting Berry Blast can.",
        image: originalPhotos.stingCan,
        prices: [["250ml", 104]]
    },

    // PREVIOUS DRINK MENU
    {
        name: "Regular Cold Drink",
        category: "beverages",
        label: "DRINKS",
        description: "Regular cold drink.",
        image: originalPhotos.regularDrink,
        prices: [["Regular", 60]]
    },
    {
        name: "Regular Sprite",
        category: "beverages",
        label: "DRINKS",
        description: "Lemon-lime cold drink.",
        image: originalPhotos.sevenUp500,
        prices: [["Regular", 70]]
    },
    {
        name: "300ml Cold Drink",
        category: "beverages",
        label: "DRINKS",
        description: "300ml cold drink.",
        image: originalPhotos.regularDrink,
        prices: [["300ml", 80]]
    },
    {
        name: "300ml Sprite",
        category: "beverages",
        label: "DRINKS",
        description: "300ml lemon-lime drink.",
        image: originalPhotos.sevenUp500,
        prices: [["300ml", 90]]
    },
    {
        name: "500ml Cold Drink",
        category: "beverages",
        label: "DRINKS",
        description: "500ml cold drink.",
        image: originalPhotos.regularDrink,
        prices: [["500ml", 110]]
    },
    {
        name: "500ml Sprite",
        category: "beverages",
        label: "DRINKS",
        description: "500ml lemon-lime drink.",
        image: originalPhotos.sevenUp500,
        prices: [["500ml", 130]]
    },
    {
        name: "1L Cold Drink",
        category: "beverages",
        label: "DRINKS",
        description: "1 litre cold drink.",
        image: originalPhotos.pepsi1000,
        prices: [["1 Litre", 170]]
    },
    {
        name: "1.5L Cold Drink",
        category: "beverages",
        label: "DRINKS",
        description: "1.5 litre cold drink.",
        image: originalPhotos.pepsi1500,
        prices: [["1.5 Litre", 220]]
    },
    {
        name: "Jug Cold Drink",
        category: "beverages",
        label: "DRINKS",
        description: "Jug cold drink.",
        image: originalPhotos.regularDrink,
        prices: [["Per Jug", 280]]
    },

    // EXTRAS
    {
        name: "Raita",
        category: "extras",
        label: "EXTRAS",
        description: "A cool, refreshing yogurt-based side dish, seasoned and served with biryani.",
        image: originalPhotos.raita,
        prices: [["Per Serving", 65]]
    },
    {
        name: "Kheer",
        category: "extras",
        label: "DESSERT",
        description: "A traditional creamy rice pudding, cooked with milk and sugar.",
        image: originalPhotos.kheer,
        prices: [["Per Serving", 195]]
    },
    {
        name: "Salad",
        category: "extras",
        label: "EXTRAS",
        description: "Fresh salad.",
        image: originalPhotos.salad,
        prices: [["Per Serving", 50]]
    },
    {
        name: "Shami Kabab",
        category: "extras",
        label: "EXTRAS",
        description: "Shami kabab.",
        image: originalPhotos.shamiKabab,
        prices: [["Per Piece", 100]]
    }
];


// 4. CREATE MENU CARDS
const foodGrid = document.getElementById("foodGrid");

function createMenuCards(category = "all") {
    if (!foodGrid) return;

    foodGrid.innerHTML = "";

    const filteredItems = menuItems.filter(item =>
        category === "all" || item.category === category
    );

    filteredItems.forEach((item, index) => {
        const priceHTML = item.prices.map(price => `
            <div class="price-row">
                <span>${price[0]}</span>
                <strong>Rs. ${Number(price[1]).toLocaleString("en-PK")}</strong>
            </div>
        `).join("");

        const message = encodeURIComponent(
            `Assalam-o-Alaikum! I would like to order ${item.name}. Please confirm availability.`
        );

        const card = document.createElement("article");
        card.className = "food-card";
        card.style.animationDelay = `${index * 0.04}s`;

        card.innerHTML = `
            <div class="food-image-wrap">
                <img
                    class="food-image"
                    src="${item.image}"
                    alt="${item.name} (illustrative photo)"
                    loading="lazy"
                >
                <span class="food-category">${item.label}</span>
            </div>

            <div class="food-info">
                <h3>${item.name}</h3>
                <p class="food-description">${item.description}</p>
                <div class="food-prices">${priceHTML}</div>

                <a
                    class="food-order"
                    href="https://wa.me/923002998613?text=${message}"
                    target="_blank"
                    rel="noopener"
                >
                    ORDER THIS ITEM ↗
                </a>
            </div>
        `;

        const image = card.querySelector(".food-image");

        image.addEventListener("error", () => {
            image.src = "https://placehold.co/800x500/21090d/d5ad65?text=A.+RAAZI+Menu";
            image.alt = `${item.name} image unavailable`;
        }, { once: true });

        foodGrid.appendChild(card);
    });
}


// 5. CATEGORY FILTERS
const filterContainer = document.querySelector(".menu-filters");

if (filterContainer) {
    filterContainer.addEventListener("click", event => {
        const button = event.target.closest(".filter-btn");
        if (!button) return;

        filterContainer.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        createMenuCards(button.dataset.category);
    });
}

createMenuCards();


// 6. SCROLL REVEAL
const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

function observeRevealElements() {
    document.querySelectorAll(".reveal:not(.visible)").forEach(element => {
        revealObserver.observe(element);
    });
}

observeRevealElements();


// 7. CINEMATIC HERO PARALLAX
const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {
    if (!hero || window.innerWidth < 768) return;

    const scrollPosition = window.scrollY;

    if (scrollPosition < hero.offsetHeight) {
        hero.style.backgroundPosition = `center ${scrollPosition * 0.15}px`;
    }
});


// 8. SMOOTH NAVIGATION
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", event => {
        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});


// 9. ORIGINAL MENU IMAGE FALLBACK
document.querySelectorAll(".menu-card img").forEach(img => {
    img.addEventListener("error", () => {
        img.parentElement.style.display = "none";
    });
});


// 10. AUTOMATIC FOOTER YEAR
const footerText = document.querySelector(".copyright");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} A. RAAZI. All rights reserved.`;
}

console.log("A. RAAZI premium restaurant website is ready.");
