/*
 * PRODUCT DATA - the single place to edit products.
 * Every item below is a SAMPLE LISTING (isPlaceholder: true). Replace with real
 * products, then set isPlaceholder to false. Set price to a number (naira) only
 * when the price is verified; leave it null to show "Contact us for price".
 */
const CATEGORIES = [
  { id: "pesticides", label: "Pesticides", image: "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Farmer applying crop protection in a field",
    blurb: "Crop protection against pests" },
  { id: "herbicides", label: "Herbicides", image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Agricultural field used for weed control",
    blurb: "Weed control for farms" },
  { id: "fertilizers", label: "Fertilizers", image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Healthy crops growing in an agricultural field",
    blurb: "Plant nutrition products" },
  { id: "sacks", label: "Produce bags and sacks", image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Rice grain ready for agricultural packaging",
    blurb: "Woven sacks for rice, maize, beans and more" }
];

const products = [
  { id: 1, name: "Insecticide", category: "pesticides",
    description: "For controlling insect pests on crops. Ask us which products are in stock.",
    price: null, image: "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Farmer applying crop protection in a field", featured: true, isPlaceholder: true },
  { id: 2, name: "Fungicide", category: "pesticides",
    description: "For protecting crops from fungal disease. Ask us which products are in stock.",
    price: null, image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Plants receiving crop care in a garden", featured: false, isPlaceholder: true },
  { id: 3, name: "Selective herbicide", category: "herbicides",
    description: "For controlling weeds among crops. Ask us which products are in stock.",
    price: null, image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Agricultural field used for weed control", featured: true, isPlaceholder: true },
  { id: 4, name: "Non-selective herbicide", category: "herbicides",
    description: "For clearing weeds before planting. Ask us which products are in stock.",
    price: null, image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Green crops growing across farmland", featured: false, isPlaceholder: true },
  { id: 5, name: "NPK fertilizer", category: "fertilizers",
    description: "Compound fertilizer for crop nutrition. Ask us which products are in stock.",
    price: null, image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Healthy crops growing in an agricultural field", featured: true, isPlaceholder: true },
  { id: 6, name: "Urea fertilizer", category: "fertilizers",
    description: "Nitrogen fertilizer for crops. Ask us which products are in stock.",
    price: null, image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Farmland prepared for crop nutrition", featured: false, isPlaceholder: true },
  { id: 7, name: "Woven sack for rice", category: "sacks",
    description: "Woven polypropylene sack for packaging and storing rice. Ask us about sizes.",
    price: null, image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Rice grain ready for agricultural packaging", featured: true, isPlaceholder: true },
  { id: 8, name: "Woven sack for maize", category: "sacks",
    description: "Woven polypropylene sack for packaging and storing maize. Ask us about sizes.",
    price: null, image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Farm produce prepared for storage and transport", featured: false, isPlaceholder: true },
  { id: 9, name: "Woven sack for beans and groundnuts", category: "sacks",
    description: "Woven polypropylene sack for beans, groundnuts and other produce. Ask us about sizes.",
    price: null, image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=600&h=450&q=85",
    imageAlt: "Agricultural produce in a field setting", featured: false, isPlaceholder: true }
];

/* ---------- Rendering ---------- */
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function categoryLabel(id) {
  const c = CATEGORIES.find(function (x) { return x.id === id; });
  return c ? c.label : id;
}

const WA_ICON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';

function productCardHtml(p) {
  const price = formatPrice(p.price);
  const priceHtml = price
    ? '<p class="product-price">' + escapeHtml(price) + "</p>"
    : '<p class="product-price is-missing">Contact us for price</p>';
  const badge = p.isPlaceholder ? '<span class="badge">Sample listing</span>' : "";
  return '<li><article class="product-card">' +
    '<div class="product-media"><img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.imageAlt) +
    '" width="600" height="450" loading="lazy">' + badge + "</div>" +
    '<div class="product-body">' +
    '<p class="product-cat">' + escapeHtml(categoryLabel(p.category)) + "</p>" +
    '<h3 class="product-name">' + escapeHtml(p.name) + "</h3>" +
    '<p class="product-desc">' + escapeHtml(p.description) + "</p>" +
    priceHtml +
    '<a class="btn btn-primary btn-block" href="' + escapeHtml(productEnquiryUrl(p)) +
    '" target="_blank" rel="noopener noreferrer">' + WA_ICON +
    'Enquire on WhatsApp<span class="visually-hidden"> about ' + escapeHtml(p.name) + "</span></a>" +
    "</div></article></li>";
}

function renderProducts(container, list) {
  container.innerHTML = list.map(productCardHtml).join("");
}

function filterProducts(category, query) {
  const q = (query || "").trim().toLowerCase();
  return products.filter(function (p) {
    const inCategory = !category || category === "all" || p.category === category;
    if (!inCategory) return false;
    if (!q) return true;
    const haystack = (p.name + " " + p.description + " " + categoryLabel(p.category)).toLowerCase();
    return haystack.indexOf(q) !== -1;
  });
}

/* ---------- Page wiring ---------- */
document.addEventListener("DOMContentLoaded", function () {
  const featured = document.getElementById("featured-grid");
  if (featured) {
    renderProducts(featured, products.filter(function (p) { return p.featured; }));
  }

  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const search = document.getElementById("product-search");
  const chipBox = document.getElementById("category-chips");
  const count = document.getElementById("result-count");
  const empty = document.getElementById("empty-state");
  const reset = document.getElementById("reset-filters");
  const validIds = CATEGORIES.map(function (c) { return c.id; });
  const fromUrl = new URLSearchParams(window.location.search).get("category");
  const state = { category: validIds.indexOf(fromUrl) !== -1 ? fromUrl : "all", query: "" };

  const chipDefs = [{ id: "all", label: "All products" }].concat(CATEGORIES);
  chipBox.innerHTML = chipDefs.map(function (c) {
    return '<button type="button" class="chip" data-category="' + c.id + '" aria-pressed="false">' +
      escapeHtml(c.label) + "</button>";
  }).join("");

  function update() {
    const list = filterProducts(state.category, state.query);
    renderProducts(grid, list);
    chipBox.querySelectorAll(".chip").forEach(function (chip) {
      chip.setAttribute("aria-pressed", String(chip.dataset.category === state.category));
    });
    empty.hidden = list.length > 0;
    grid.hidden = list.length === 0;
    count.textContent = list.length === 1 ? "Showing 1 product" : "Showing " + list.length + " products";
  }

  chipBox.addEventListener("click", function (e) {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.category = chip.dataset.category;
    update();
  });
  search.addEventListener("input", function () {
    state.query = search.value;
    update();
  });
  reset.addEventListener("click", function () {
    state.category = "all";
    state.query = "";
    search.value = "";
    update();
    search.focus();
  });
  update();
});
