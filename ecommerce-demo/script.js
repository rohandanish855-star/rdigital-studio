const products = [
  {
    id: 1,
    name: "Essential Jacket",
    price: 68,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 2,
    name: "Classic Timepiece",
    price: 95,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 3,
    name: "Calm Living Set",
    price: 54,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 4,
    name: "Everyday Tote",
    price: 72,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 5,
    name: "Motion Sneakers",
    price: 84,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 6,
    name: "Quiet Moments",
    price: 32,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=300&q=80"
  }
];

let cart = [];

const cartButton = document.getElementById("cartButton");
const closeCart = document.getElementById("closeCart");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const drawerCount = document.getElementById("drawerCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function hideCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
cartOverlay.addEventListener("click", hideCart);

function addToCart(id) {
  const product = products.find(item => item.id === Number(id));

  if (!product) return;

  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();
  showToast(product.name + " added to your bag");
}

document.querySelectorAll(".quick-add").forEach(button => {
  button.addEventListener("click", () => {
    addToCart(button.dataset.id);
  });
});

function updateCart() {
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  cartCount.textContent = totalItems;
  drawerCount.textContent = `(${totalItems})`;
  cartSubtotal.textContent = `$${subtotal}`;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is currently empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>$${item.price}</p>
        <div class="quantity-controls">
          <button data-action="decrease" data-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button data-action="increase" data-id="${item.id}">+</button>
        </div>
      </div>
      <button class="remove-item" data-action="remove" data-id="${item.id}">
        REMOVE
      </button>
    </div>
  `).join("");
}

cartItems.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;
  const item = cart.find(product => product.id === id);

  if (!item) return;

  if (action === "increase") {
    item.quantity++;
  }

  if (action === "decrease") {
    item.quantity--;

    if (item.quantity <= 0) {
      cart = cart.filter(product => product.id !== id);
    }
  }

  if (action === "remove") {
    cart = cart.filter(product => product.id !== id);
    showToast("Product removed");
  }

  updateCart();
});

// Category filtering
const categoryButtons = document.querySelectorAll(".category-card");
const productCards = document.querySelectorAll(".product-card");
const productTotal = document.getElementById("productTotal");

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.category;
    let visibleCount = 0;

    productCards.forEach(card => {
      const match =
        category === "all" || card.dataset.category === category;

      card.style.display = match ? "" : "none";

      if (match) visibleCount++;
    });

    productTotal.textContent =
      `${String(visibleCount).padStart(2, "0")} PRODUCTS`;
  });
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// Newsletter demo
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  document.getElementById("newsletterStatus").textContent =
    "Thank you! This is a demo subscription form.";

  event.target.reset();
});

// Demo checkout
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your bag is empty");
    return;
  }

  showToast("Demo only — no real checkout or payment");
});

// Scroll reveal animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// Initial cart display
updateCart();