const root = document.getElementById("confirmation-root");
const order = Store.getOrders().find((entry) => entry.id === new URLSearchParams(window.location.search).get("id"));

if (!order) {
  root.innerHTML = `
    <div class="empty-state">
      <h1>Order not found</h1>
      <p>That confirmation is not saved in this browser.</p>
      <a class="btn" href="products.html">Browse products</a>
    </div>`;
} else {
  const when = new Date(order.created).toLocaleString();
  root.innerHTML = `
    <article class="confirm-card">
      <p class="eyebrow">Test order placed</p>
      <h1>${escapeHtml(order.id)}</h1>
      <p>Thanks, ${escapeHtml(order.name)}. Nothing was charged. Keep this page if you want the receipt.</p>
      <div class="confirm-meta">
        <div><dt>Placed</dt><dd>${escapeHtml(when)}</dd></div>
        <div><dt>Email</dt><dd>${escapeHtml(order.email)}</dd></div>
        <div><dt>Ready</dt><dd>${escapeHtml(order.date)}</dd></div>
        <div><dt>${order.fulfillment === "shipping" ? "Ship to" : "Pickup"}</dt><dd>${order.fulfillment === "shipping" ? escapeHtml(order.address) : SHOP.addressLines.join(", ")}</dd></div>
      </div>
      <ul class="summary-items">
        ${order.items.map((item) => `<li><span>${escapeHtml(item.title)} × ${item.qty}</span><span>${formatMoney(item.price * item.qty)}</span></li>`).join("")}
      </ul>
      <div class="totals">
        <div><span>Subtotal</span><span>${formatMoney(order.totals.subtotal)}</span></div>
        <div><span>Promo</span><span>-${formatMoney(order.totals.discount)}</span></div>
        <div><span>Shipping</span><span>${formatMoney(order.totals.shippingFee)}</span></div>
        <div><span>Tax</span><span>${formatMoney(order.totals.tax)}</span></div>
        <div class="grand"><span>Total</span><span>${formatMoney(order.totals.total)}</span></div>
      </div>
      <div class="card-actions">
        <a class="btn" href="account.html">View account</a>
        <a class="btn ghost-btn" href="products.html">Keep shopping</a>
      </div>
    </article>`;
}
