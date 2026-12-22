const root = document.getElementById("cart-root");

function summaryRows(totals) {
  return `
    <div class="totals">
      <div><span>Subtotal</span><span>${formatMoney(totals.subtotal)}</span></div>
      <div><span>Promo</span><span>-${formatMoney(totals.discount)}</span></div>
      <div><span>Tax (8.25%)</span><span>${formatMoney(totals.tax)}</span></div>
      <div class="grand"><span>Total</span><span>${formatMoney(totals.total)}</span></div>
    </div>
    <p class="fine-print">Shipping is calculated at checkout. Orders of $50 or more ship free.</p>`;
}

function renderCart() {
  const items = Store.cartDetailed();
  if (!items.length) {
    root.innerHTML = `
      <div class="empty-state">
        <h1>Your cart is empty</h1>
        <p>Food, toys, cages, and tanks are stocked whenever you are ready.</p>
        <a class="btn" href="products.html">Browse products</a>
      </div>`;
    return;
  }
  const totals = Store.totals(false);
  root.innerHTML = `
    <div class="page-heading">
      <h1>Your cart</h1>
      <p>${Store.cartCount()} item${Store.cartCount() === 1 ? "" : "s"} ready for pickup or shipping.</p>
    </div>
    <div class="cart-layout">
      <div>
        ${items
          .map(
            (item) => `
            <article class="cart-line">
              <img src="${item.img}" alt="">
              <div>
                <h2><a href="product.html?id=${item.id}">${escapeHtml(item.title)}</a></h2>
                <p>${formatMoney(item.price)}</p>
              </div>
              <label class="qty-label">Qty
                <input type="number" min="1" max="24" value="${item.qty}" data-qty="${item.id}">
              </label>
              <strong>${formatMoney(item.price * item.qty)}</strong>
              <button class="text-btn" type="button" data-remove="${item.id}">Remove</button>
            </article>`
          )
          .join("")}
      </div>
      <aside class="summary-card">
        <h2>Order summary</h2>
        <form id="promo-form" class="promo-form">
          <label>Promo code
            <input type="text" name="promo" value="${escapeHtml(Store.getPromo())}" placeholder="PET10">
          </label>
          <button class="btn ghost-btn" type="submit">Apply</button>
        </form>
        <p id="promo-message" class="form-message"></p>
        ${summaryRows(totals)}
        <a class="btn checkout-btn" href="checkout.html">Checkout</a>
      </aside>
    </div>`;

  root.querySelectorAll("[data-qty]").forEach((input) => {
    input.addEventListener("change", () => {
      Store.setQty(input.dataset.qty, input.value);
      renderCart();
    });
  });
  root.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      Store.removeItem(button.dataset.remove);
      renderCart();
    });
  });
  const promoForm = document.getElementById("promo-form");
  promoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = Store.setPromo(new FormData(promoForm).get("promo"));
    renderCart();
    const message = document.getElementById("promo-message");
    if (message) {
      message.textContent = result.message;
      message.classList.toggle("is-error", !result.ok);
    }
  });
}

renderCart();
