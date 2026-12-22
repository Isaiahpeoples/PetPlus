const root = document.getElementById("product-root");
const params = new URLSearchParams(window.location.search);
const product = getProduct(params.get("id"));

if (!product) {
  root.innerHTML = `
    <div class="empty-state">
      <h1>That product is not in the case</h1>
      <p>The shelf may have moved. The full list is still on the products page.</p>
      <a class="btn" href="products.html">Back to products</a>
    </div>`;
} else {
  document.title = `PET+ | ${product.title}`;
  const related = PRODUCTS.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  root.innerHTML = `
    <article class="product-detail">
      <div class="product-photo"><img src="${product.img}" alt="${escapeHtml(product.title)}"></div>
      <div>
        <p class="eyebrow">${escapeHtml(product.category)}</p>
        <h1>${escapeHtml(product.title)}</h1>
        <p class="detail-price">${formatMoney(product.price)}</p>
        <p>${escapeHtml(product.desc)}</p>
        <form class="detail-form" id="add-form">
          <label>Quantity
            <input type="number" name="qty" min="1" max="24" value="1" required>
          </label>
          <button class="btn" type="submit">Add to cart</button>
        </form>
        <p class="fine-print">Pickup is ready the same day. Shipping is $6, and free once the discounted subtotal reaches $50.</p>
      </div>
    </article>
    ${
      related.length
        ? `<section class="related">
            <h2>More from the ${escapeHtml(product.category)} shelf</h2>
            <div class="related-grid">
              ${related
                .map(
                  (item) => `
                  <a class="related-card" href="product.html?id=${item.id}">
                    <span class="photo-frame"><img src="${item.img}" alt="${escapeHtml(item.title)}"></span>
                    <span>${escapeHtml(item.title)}</span>
                    <strong>${formatMoney(item.price)}</strong>
                  </a>`
                )
                .join("")}
            </div>
          </section>`
        : ""
    }`;

  document.getElementById("add-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const qty = new FormData(event.currentTarget).get("qty");
    Store.addItem(product.id, qty);
    showToast(`${product.title} added to the cart`);
  });
}
