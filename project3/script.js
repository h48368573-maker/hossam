const sizes = ["Small", "Medium", "Large"];

const products = [
  { name: "Cappuccino", description: "Rich espresso with creamy milk foam", image: "images/cappuccino.svg", prices: [55, 70, 85] },
  { name: "Iced Latte", description: "Cold espresso with fresh milk", image: "images/iced-latte.svg", prices: [60, 75, 90] },
  { name: "Hot Coffee", description: "Freshly brewed premium coffee", image: "images/hot-coffee.svg", prices: [40, 55, 70] },
  { name: "Croissant", description: "Fresh buttery French croissant", image: "images/croissant.svg", prices: [45, 45, 45] },
  { name: "Chocolate Cake", description: "Delicious rich chocolate cake", image: "images/chocolate-cake.svg", prices: [80, 80, 80] },
  { name: "Donuts", description: "Fresh glazed sweet donuts", image: "images/donuts.svg", prices: [35, 35, 35] }
];

const CART_KEY = "velve_cart";
let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

const minInput = document.getElementById("minPrice");
const maxInput = document.getElementById("maxPrice");
const sizeInput = document.getElementById("sizeSlider");

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartDisplay();
}
function updateCartDisplay() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  if (countEl) countEl.textContent = count;
  if (itemsEl) itemsEl.textContent = count;
  if (totalEl) totalEl.textContent = total + " EGP";
}
function getSize() { return Number(sizeInput.value); }

function updatePriceLabels() {
  let min = Number(minInput.value);
  let max = Number(maxInput.value);
  if (min > max) {
    if (document.activeElement === minInput) { maxInput.value = min; max = min; }
    else { minInput.value = max; min = max; }
  }
  document.getElementById("minLabel").textContent = min;
  document.getElementById("maxLabel").textContent = max;
  const left = ((min - 30) / 220) * 100;
  const right = ((max - 30) / 220) * 100;
  document.getElementById("trackFill").style.right = left + "%";
  document.getElementById("trackFill").style.width = (right - left) + "%";
  renderProducts();
}
function updateSize() {
  document.getElementById("sizeLabel").textContent = sizes[getSize()];
  renderProducts();
}
function renderProducts() {
  const container = document.getElementById("products");
  if (!container) return;
  const min = Number(minInput.value), max = Number(maxInput.value), size = getSize();
  const filtered = products.filter(product => product.prices[size] >= min && product.prices[size] <= max);
  if (!filtered.length) {
    container.innerHTML = '<div class="empty">No products found. Try changing the filters ☕</div>';
    return;
  }
  container.innerHTML = filtered.map(product => {
    const price = product.prices[size];
    const productIndex = products.indexOf(product);
    return `
      <article class="product">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-info">
          <h3>${product.name}</h3><p>${product.description}</p>
          <div class="product-bottom">
            <span class="price">${price} EGP</span>
            <button onclick="addToCart(${productIndex})">Add to Cart +</button>
          </div>
        </div>
      </article>`;
  }).join("");
}
function addToCart(productIndex) {
  const product = products[productIndex];
  const size = getSize();
  const price = product.prices[size];
  const existing = cart.find(item => item.name === product.name && item.size === sizes[size]);
  if (existing) existing.quantity += 1;
  else cart.push({ name: product.name, size: sizes[size], price, quantity: 1 });
  saveCart();
}
function clearCart() {
  cart = [];
  saveCart();
}

if (minInput && maxInput && sizeInput) {
  minInput.addEventListener("input", updatePriceLabels);
  maxInput.addEventListener("input", updatePriceLabels);
  sizeInput.addEventListener("input", updateSize);
  updatePriceLabels();
  updateSize();
}
updateCartDisplay();
