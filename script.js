
const WHATSAPP_NUMBER = "919966610100";

const RESTAURANT_NAME = "GAMYAM - THE SPICE KITCHEN";

const MENU = [
  {
    id: "soups",
    name: "Soups",
    items: [
      ["Corn Soup",79,1],
      ["Manchow Soup",79,1],
      ["Chicken Corn Soup",99,0],
      ["Chicken Manchow Soup",99,0]
    ]
  },
  {
    id: "veg",
    name: "Chinese Veg Starters",
    items: [
      ["Gobi 65",99,1],
      ["Crispy Corn",129,1],
      ["Paneer 65",99,1],
      ["Veg Manchurian",99,1],
      ["Gobi Manchurian",99,1]
    ]
  },
  {
    id: "nonveg",
    name: "Chinese Non-Veg Starters",
    items: [
      ["Chicken Lollypop",150,0],
      ["Chilly Chicken",200,0],
      ["Chicken 65",200,0],
      ["Peri Peri Chicken",200,0],
      ["Schezwan Chicken",200,0],
      ["Crispy Prawns",249,0],
      ["Golden Prawns",249,0],
      ["Tawa Fish Fry",150,0,"per piece"]
    ]
  },
  {
    id: "noodles",
    name: "Noodles",
    items: [
      ["Veg Noodles",79,1],
      ["Schezwan Veg Noodles",99,1],
      ["Egg Noodles",99,0],
      ["Chicken Noodles",149,0],
      ["Schezwan Chicken Noodles",169,0]
    ]
  }
];

/* FOOD IMAGES */

const IMAGES = {
  "Corn Soup": "photo-1547592180-85f173990554",
  "Manchow Soup": "photo-1547592180-85f173990554",
  "Chicken Corn Soup": "photo-1547592180-85f173990554",
  "Chicken Manchow Soup": "photo-1547592180-85f173990554",
  "Gobi 65": "photo-1601050690597-df0568f70950",
  "Crispy Corn": "photo-1573080496219-bb080dd4f877",
  "Paneer 65": "photo-1567188040759-fb8a883dc6d8",
  "Veg Manchurian": "photo-1625398407796-82650a8c135f",
  "Gobi Manchurian": "photo-1601050690597-df0568f70950",
  "Chicken Lollypop": "photo-1626645738196-c2a7c87a8f58",
  "Chilly Chicken": "photo-1603894584373-5ac82b2ae398",
  "Chicken 65": "photo-1603894584373-5ac82b2ae398",
  "Peri Peri Chicken": "photo-1626645738196-c2a7c87a8f58",
  "Schezwan Chicken": "photo-1603894584373-5ac82b2ae398",
  "Crispy Prawns": "photo-1625944525533-473f1a3d54e7",
  "Golden Prawns": "photo-1625944525533-473f1a3d54e7",
  "Tawa Fish Fry": "photo-1519708227418-c8fd9a32b7a2",
  "Veg Noodles": "photo-1569718212165-3a8278d5f624",
  "Schezwan Veg Noodles": "photo-1569718212165-3a8278d5f624",
  "Egg Noodles": "photo-1569718212165-3a8278d5f624",
  "Chicken Noodles": "photo-1569718212165-3a8278d5f624",
  "Schezwan Chicken Noodles": "photo-1569718212165-3a8278d5f624"
};

const FOOD_FALLBACK =
  "https://placehold.co/600x400/211f1b/ff7138?text=GAMYAM";

/* CONVERT MENU INTO PRODUCTS */

const foodItems = MENU.flatMap(category =>
  category.items.map((item,index) => {

    const name = item[0];

    return {
      id: `${category.id}-${index}`,
      name,
      category: category.id,
      categoryName: category.name,
      price: item[1],
      veg: item[2] === 1,
      unit: item[3] || "",
      image: IMAGES[name]
        ? `https://images.unsplash.com/${IMAGES[name]}?w=600&auto=format&fit=crop&q=80`
        : FOOD_FALLBACK
    };

  })
);

/* STATE */

let cart = [];
let selectedCategory = "All";

/* DOM ELEMENTS */

const foodGrid = document.getElementById("foodGrid");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

const checkoutOverlay = document.getElementById("checkoutOverlay");
const checkoutTotal = document.getElementById("checkoutTotal");

const searchInput = document.getElementById("searchInput");

const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.getElementById("navLinks");

const checkoutForm = document.getElementById("checkoutForm");

const addressGroup = document.getElementById("addressGroup");
const customerAddress = document.getElementById("customerAddress");

/* CURRENCY */

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

/* UPDATE MENU COUNT */

function updateMenuCount(count) {
  document.getElementById("menuCount").textContent =
    `Showing ${count} of ${foodItems.length} dishes`;
}

/* RENDER MENU */

function renderMenu() {

  const searchText = searchInput.value
    .toLowerCase()
    .trim();

  const filteredItems = foodItems.filter(item => {

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchText) ||
      item.categoryName.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;

  });

  updateMenuCount(filteredItems.length);

  if (!filteredItems.length) {

    foodGrid.innerHTML = `
      <div class="no-results">
        <h3>😕 No dishes found</h3>
        <p>Try another search or category.</p>
      </div>
    `;

    return;
  }

  foodGrid.innerHTML = filteredItems.map(item => `

    <article class="food-card">

      <div class="food-image">

        <img
          src="${item.image}"
          alt="${item.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${FOOD_FALLBACK}'"
        >

        <span class="food-tag ${item.veg ? "veg" : "nonveg"}">
          ${item.veg ? "🟢 VEG" : "🔴 NON-VEG"}
        </span>

      </div>

      <div class="food-info">

        <h3>${item.name}</h3>

        <p>
          ${item.categoryName}
          ${item.unit ? " · " + item.unit : ""}
        </p>

        <div class="food-bottom">

          <span class="food-price">
            ${money(item.price)}
            ${item.unit ? `<small>/${item.unit}</small>` : ""}
          </span>

          <button
            class="add-btn"
            type="button"
            data-add="${item.id}"
          >
            + Add
          </button>

        </div>

      </div>

    </article>

  `).join("");

}

/* CATEGORY FILTER */

document.querySelectorAll(".category").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".category").forEach(btn => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed","false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed","true");

    selectedCategory = button.dataset.category;

    renderMenu();

  });

});

/* SEARCH */

searchInput.addEventListener("input",renderMenu);

/* ADD TO CART */

function addToCart(id) {

  const product = foodItems.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {

    existing.quantity++;

  } else {

    cart.push({
      ...product,
      quantity:1
    });

  }

  updateCart();

}

/* MENU CLICK DELEGATION */

foodGrid.addEventListener("click",event => {

  const button = event.target.closest("[data-add]");

  if (!button) return;

  addToCart(button.dataset.add);

  const original = button.textContent;

  button.textContent = "✓ Added";
  button.disabled = true;

  setTimeout(() => {

    button.textContent = original;
    button.disabled = false;

  },800);

});

/* CHANGE QUANTITY */

function changeQuantity(id,change) {

  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {

    cart = cart.filter(item => item.id !== id);

  }

  updateCart();

}

/* CART TOTAL */

function getTotal() {

  return cart.reduce(
    (sum,item) => sum + item.price * item.quantity,
    0
  );

}

/* CART QUANTITY */

function getCartQuantity() {

  return cart.reduce(
    (sum,item) => sum + item.quantity,
    0
  );

}

/* UPDATE CART */

function updateCart() {

  const quantity = getCartQuantity();
  const total = getTotal();

  cartCount.textContent = quantity;

  cartTotal.textContent = money(total);

  checkoutTotal.textContent = money(total);

  const checkoutButton = document.getElementById("checkoutBtn");

  checkoutButton.disabled = cart.length === 0;

  if (cart.length === 0) {

    cartItems.innerHTML = `

      <div class="empty-cart">

        <span>🛍️</span>

        <h3>Your cart is empty</h3>

        <p>Let's find something delicious!</p>

      </div>

    `;

    return;

  }

  cartItems.innerHTML = cart.map(item => `

    <div class="cart-item">

      <img
        src="${item.image}"
        alt="${item.name}"
        onerror="this.onerror=null;this.src='${FOOD_FALLBACK}'"
      >

      <div class="cart-item-info">

        <h4>${item.name}</h4>

        <p>
          ${money(item.price * item.quantity)}
        </p>

        <div class="quantity">

          <button
            type="button"
            data-quantity="${item.id}"
            data-change="-1"
            aria-label="Decrease ${item.name} quantity"
          >−</button>

          <span>${item.quantity}</span>

          <button
            type="button"
            data-quantity="${item.id}"
            data-change="1"
            aria-label="Increase ${item.name} quantity"
          >+</button>

        </div>

      </div>

    </div>

  `).join("");

}

/* CART QUANTITY BUTTONS */

cartItems.addEventListener("click",event => {

  const button = event.target.closest("[data-quantity]");

  if (!button) return;

  changeQuantity(
    button.dataset.quantity,
    Number(button.dataset.change)
  );

});

/* OPEN CART */

function openCart() {

  closeMobileMenu();

  cartDrawer.classList.add("show");
  cartOverlay.classList.add("show");

  cartDrawer.setAttribute("aria-hidden","false");

  document.body.classList.add("no-scroll");

}

/* CLOSE CART */

function closeCart() {

  cartDrawer.classList.remove("show");
  cartOverlay.classList.remove("show");

  cartDrawer.setAttribute("aria-hidden","true");

  if (!checkoutOverlay.classList.contains("show")) {
    document.body.classList.remove("no-scroll");
  }

}

document.getElementById("openCart")
  .addEventListener("click",openCart);

document.getElementById("closeCart")
  .addEventListener("click",closeCart);

cartOverlay.addEventListener("click",closeCart);

/* OPEN CHECKOUT */

document.getElementById("checkoutBtn")
  .addEventListener("click",() => {

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    closeCart();

    checkoutTotal.textContent = money(getTotal());

    checkoutOverlay.classList.add("show");

    document.body.classList.add("no-scroll");

  });

/* CLOSE CHECKOUT */

function closeCheckout() {

  checkoutOverlay.classList.remove("show");

  if (!cartDrawer.classList.contains("show")) {
    document.body.classList.remove("no-scroll");
  }

}

document.getElementById("closeCheckout")
  .addEventListener("click",closeCheckout);

checkoutOverlay.addEventListener("click",event => {

  if (event.target === checkoutOverlay) {
    closeCheckout();
  }

});

/* DELIVERY ADDRESS TOGGLE */

function updateOrderType() {

  const selected = document.querySelector(
    'input[name="orderType"]:checked'
  );

  const delivery = selected && selected.value === "Delivery";

  addressGroup.classList.toggle("hidden",!delivery);

  customerAddress.required = !!delivery;

  if (!delivery) {
    customerAddress.value = "";
  }

}

document.querySelectorAll('input[name="orderType"]')
  .forEach(radio => {

    radio.addEventListener("change",updateOrderType);

  });

/* WHATSAPP CHECKOUT */

checkoutForm.addEventListener("submit",event => {

  event.preventDefault();

  if (cart.length === 0) {

    alert("Your cart is empty.");

    closeCheckout();

    return;

  }

  if (!checkoutForm.reportValidity()) {
    return;
  }

  const name = document.getElementById("customerName")
    .value.trim();

  const phone = document.getElementById("customerPhone")
    .value.trim();

  const orderType = document.querySelector(
    'input[name="orderType"]:checked'
  ).value;

  const address = customerAddress.value.trim();

  const note = document.getElementById("orderNote")
    .value.trim();

  if (orderType === "Delivery" && !address) {

    alert("Please enter your delivery address.");

    customerAddress.focus();

    return;

  }

  const total = getTotal();

  let message = `
🍽️ *NEW ORDER - ${RESTAURANT_NAME}*

👤 *Customer:* ${name}
📞 *Phone:* ${phone}
📦 *Order Type:* ${orderType}
`;

  if (orderType === "Delivery") {
    message += `📍 *Address:* ${address}\n`;
  }

  message += "\n*ORDER DETAILS*\n\n";

  cart.forEach((item,index) => {

    message +=
      `${index + 1}. ${item.name}\n` +
      `   Quantity: ${item.quantity}\n` +
      `   Price: ${money(item.price * item.quantity)}\n\n`;

  });

  message += `*TOTAL: ${money(total)}*\n`;

  if (note) {
    message += `\n📝 *Instructions:* ${note}\n`;
  }

  message +=
    "\nPlease confirm my order. Thank you!";

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url,"_blank","noopener,noreferrer");

});

/* MOBILE NAVIGATION */

function closeMobileMenu() {

  navLinks.classList.remove("open");

  mobileMenu.setAttribute("aria-expanded","false");

  mobileMenu.textContent = "☰";

}

mobileMenu.addEventListener("click",() => {

  const isOpen = navLinks.classList.toggle("open");

  mobileMenu.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  mobileMenu.textContent = isOpen ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a")
  .forEach(link => {

    link.addEventListener("click",closeMobileMenu);

  });

/* ESCAPE KEY */

document.addEventListener("keydown",event => {

  if (event.key === "Escape") {

    closeCart();
    closeCheckout();
    closeMobileMenu();

  }

});

/* FOOTER YEAR */

document.getElementById("year").textContent =
  new Date().getFullYear();

/* INITIALIZE */

renderMenu();
updateCart();
updateOrderType();
