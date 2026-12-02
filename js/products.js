const CART_KEY = "funkoshop-cart";
function getCart() {
  try { const value = JSON.parse(localStorage.getItem(CART_KEY) || "[]"); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  document.querySelectorAll("[data-cart-count]").forEach(node => { node.textContent = count; node.hidden = count === 0; });
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
  document.dispatchEvent(new Event("cart:updated"));
}
function addToCart(product, quantity) {
  const cart = getCart();
  const amount = Math.max(1, parseInt(quantity || "1", 10) || 1);
  const existing = cart.find(item => String(item.id) === String(product.id));
  if (existing) existing.quantity += amount;
  else cart.push({ id: String(product.id), title: product.title, price: Number(product.price) || 0, image: product.image || "", quantity: amount });
  saveCart(cart);
  const status = document.getElementById("site-status");
  if (status) status.textContent = product.title + " agregado al carrito.";
}
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  document.addEventListener("click", event => {
    const button = event.target.closest(".product-button");
    if (button) {
      const card = button.closest(".product-card");
      if (!card) return;
      addToCart({ id: card.dataset.id || card.dataset.title, title: card.dataset.title || card.querySelector(".producto-nombre")?.textContent.trim(),
        price: card.dataset.price || card.querySelector(".producto-precio")?.dataset.price, image: card.dataset.image || card.querySelector("img")?.src });
      return;
    }
    if (event.target.closest("#btn-agregar")) {
      const item = document.querySelector(".item");
      addToCart({ id: item?.dataset.id || "baby-yoda-blueball", title: item?.dataset.title || document.querySelector(".item-info h1")?.textContent.trim() || "Baby Yoda Blueball",
        price: item?.dataset.price || 1799.99, image: item?.dataset.image || document.querySelector(".item > img")?.src || "" },
        document.getElementById("cantidad")?.value);
    }
  });
  window.addEventListener("storage", updateCartCount);
});
