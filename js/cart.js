function renderCart() {
  const container = document.getElementById("item-products");
  if (!container) return;
  const cart = getCart();
  const checkout = document.getElementById("checkout-button");
  if (checkout) checkout.hidden = !cart.length;
  if (!cart.length) { container.innerHTML = '<p>Tu carrito está vacío. <a href="shop.html">Explorá los productos</a>.</p>'; return; }
  const rows = cart.map(item => '<tr><td class="cart-product">' + (item.image ? '<img src="' + String(item.image).replace(/"/g, "&quot;") + '" alt="">' : "") + item.title +
    '</td><td>' + money(item.price) + '</td><td><label class="sr-only" for="qty-' + item.id + '">Cantidad de ' + item.title + '</label>' +
    '<input id="qty-' + item.id + '" type="number" min="1" value="' + item.quantity + '" data-qty="' + item.id + '"></td><td>' + money(item.price * item.quantity) +
    '</td><td><button type="button" class="boton boton-secundario" data-remove="' + item.id + '">Quitar</button></td></tr>').join("");
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  container.innerHTML = '<div class="tabla-scroll"><table class="cart-table"><thead><tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th>Acciones</th></tr></thead><tbody>' +
    rows + '</tbody><tfoot><tr><th colspan="3">Total</th><td colspan="2">' + money(total) + '</td></tr></tfoot></table></div>';
}
function finalizarCompra() {
  const cart = getCart();
  if (!cart.length) return;
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (!confirm("¿Confirmás la compra por " + money(total) + "?")) return;
  saveCart([]);
  renderCart();
  const message = document.getElementById("cart-message");
  if (message) message.textContent = "¡Compra simulada con éxito! Gracias por elegir Funkoshop.";
}
document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  document.getElementById("checkout-button")?.addEventListener("click", finalizarCompra);
  document.getElementById("item-products")?.addEventListener("change", event => {
    const input = event.target.closest("[data-qty]");
    if (!input) return;
    const cart = getCart(), item = cart.find(product => product.id === input.dataset.qty);
    if (item) item.quantity = Math.max(1, parseInt(input.value, 10) || 1);
    saveCart(cart); renderCart();
  });
  document.getElementById("item-products")?.addEventListener("click", event => {
    const button = event.target.closest("[data-remove]");
    if (!button) return;
    saveCart(getCart().filter(item => item.id !== button.dataset.remove)); renderCart();
  });
  document.addEventListener("cart:updated", renderCart);
});
