let products = [];
let allProducts = [];
let shown = 0;
const PAGE_SIZE = 6;

function money(value) {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "USD" }).format(Number(value) || 0);
}
function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
function makeCard(product) {
  const image = product.thumbnail || product.images?.[0] || "";
  const card = document.createElement("article");
  card.className = "producto product-card";
  card.dataset.id = product.id;
  card.dataset.title = product.title;
  card.dataset.price = product.price;
  card.dataset.image = image;
  card.innerHTML = '<a href="item.html"><img src="' + safe(image) + '" alt="' + safe(product.title) + '" loading="lazy"></a>' +
    '<div class="product-details"><p class="producto-licencia">' + safe(product.category || "Coleccionables") + '</p>' +
    '<h2 class="producto-nombre">' + safe(product.title) + '</h2><p class="product-description">' + safe(product.description || "") + '</p>' +
    '<p class="producto-precio">' + money(product.price) + '</p><button type="button" class="boton product-button">Agregar al carrito</button></div>';
  return card;
}
async function apiProducts() {
  const container = document.getElementById("product-container");
  if (!container) return;
  container.setAttribute("aria-busy", "true");
  container.textContent = "Cargando productos…";
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    allProducts = Array.isArray(data.products) ? data.products : [];
    products = [...allProducts];
    shown = 0;
    applyProductFilters();
  } catch (error) {
    console.error("Error al cargar productos:", error);
    container.innerHTML = '<p role="alert">No se pudieron cargar los productos. Revisá tu conexión e intentá nuevamente.</p>';
  } finally {
    container.removeAttribute("aria-busy");
  }
}
function addProducts() {
  const container = document.getElementById("product-container");
  const button = document.getElementById("mostrar-products");
  if (!container) return;
  products.slice(shown, shown + PAGE_SIZE).forEach(product => container.appendChild(makeCard(product)));
  shown = Math.min(shown + PAGE_SIZE, products.length);
  if (button) button.hidden = shown >= products.length;
}
document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("product-container")) return;
  document.getElementById("mostrar-products")?.addEventListener("click", addProducts);
  apiProducts();
});

function applyProductFilters() {
  const query = document.getElementById("buscador")?.value.trim().toLowerCase() || "";
  const min = Number(document.getElementById("precio-min")?.value) || 0;
  const maxRaw = document.getElementById("precio-max")?.value;
  const max = maxRaw === "" || maxRaw == null ? Infinity : Number(maxRaw);
  products = allProducts.filter(p => (p.title + " " + p.category).toLowerCase().includes(query) && p.price >= min && p.price <= max);
  const order = document.getElementById("orden")?.value;
  products.sort((a, b) => order === "asc" ? a.price - b.price : b.price - a.price);
  shown = 0;
  const container = document.getElementById("product-container");
  if (container) { container.replaceChildren(); addProducts(); }
}
document.addEventListener("DOMContentLoaded", () => {
  ["buscador", "precio-min", "precio-max"].forEach(id => document.getElementById(id)?.addEventListener("input", applyProductFilters));
  document.getElementById("orden")?.addEventListener("change", applyProductFilters);
});

