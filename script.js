const services = [
  {
    id: 1,
    name: "Dry Cleaning",
    price: 200,
    image: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Leather & Suede Cleaning",
    price: 999,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Ironing",
    price: 30,
    image: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Wedding Dress Cleaning",
    price: 2400,
    image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Wash And Fold",
    price: 140,
    image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Stain Removal",
    price: 500,
    image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80"
  }
];

let currentIndex = 0;
let cart = [];

// DOM Elements
const serviceImage = document.getElementById("service-image");
const serviceName = document.getElementById("service-name");
const servicePrice = document.getElementById("service-price");
const skipBtn = document.getElementById("skip-btn");
const addBtn = document.getElementById("add-btn");

const cartContainer = document.getElementById("cart-items-container");
const totalAmountEl = document.getElementById("total-amount");
const bookingForm = document.getElementById("booking-form");
const bookBtn = document.getElementById("book-btn");
const feedbackEl = document.getElementById("form-feedback");

const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email-id");
const phoneInput = document.getElementById("phone-number");

// Render current service card on the right
function renderCurrentService() {
  const service = services[currentIndex];
  serviceImage.src = service.image;
  serviceImage.alt = service.name;
  serviceName.textContent = service.name;
  servicePrice.textContent = `₹${service.price.toFixed(2)}`;
}

// Advance to next service (loops back to start)
function nextService() {
  currentIndex = (currentIndex + 1) % services.length;
  renderCurrentService();
}

// Render cart table & update Book Now button state
function renderCart() {
  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">i</div>
        <p class="empty-title">No Items Added</p>
        <p class="empty-sub">Add items to the cart from the services bar</p>
      </div>
    `;
    totalAmountEl.textContent = "₹ 0";
    bookBtn.classList.add("disabled");
    return;
  }

  cartContainer.innerHTML = cart
    .map(
      (item, index) => `
      <div class="cart-row">
        <span>${index + 1}</span>
        <span>${item.name}</span>
        <span>₹${item.price.toFixed(2)}</span>
      </div>
    `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalAmountEl.textContent = `₹ ${total.toFixed(2)}`;
  bookBtn.classList.remove("disabled");
  hideFeedback();
}

function showFeedback(message, type) {
  const icon = type === "error" ? "ⓘ" : "✔";
  feedbackEl.textContent = `${icon} ${message}`;
  feedbackEl.className = `feedback-message ${type}`;
}

function hideFeedback() {
  feedbackEl.className = "feedback-message hidden";
  feedbackEl.textContent = "";
}

// Event Listeners
addBtn.addEventListener("click", () => {
  const currentService = services[currentIndex];
  cart.push(currentService);
  renderCart();
  nextService();
});

skipBtn.addEventListener("click", () => {
  nextService();
});

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (cart.length === 0) {
    showFeedback("Add the items to the cart to book", "error");
    return;
  }

  const name = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();

  if (!name || !email || !phone) {
    showFeedback("Please fill in your Full Name, Email ID, and Phone Number", "error");
    return;
  }

  showFeedback("Thank you for contacting, we will get back to you soon", "success");

  // Reset cart & form after 3 seconds (matching video behavior)
  setTimeout(() => {
    cart = [];
    currentIndex = 0;
    bookingForm.reset();
    hideFeedback();
    renderCart();
    renderCurrentService();
  }, 3000);
});

// Initialize app
renderCurrentService();
renderCart();