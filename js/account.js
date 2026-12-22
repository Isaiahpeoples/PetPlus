const root = document.getElementById("account-root");
const session = Store.getSession();

if (!session) {
  window.location.href = "login.html?next=account.html";
} else {
  const orders = Store.getOrders().filter((order) => order.email === session.email);
  root.innerHTML = `
    <div class="page-heading">
      <h1>Hello, ${escapeHtml(session.name.split(" ")[0])}</h1>
      <p>Orders placed with ${escapeHtml(session.email)}.</p>
    </div>
    <div class="card-actions">
      <a class="btn" href="products.html">View products</a>
      <button class="btn ghost-btn" type="button" id="logout-btn">Log out</button>
    </div>
    <div class="order-list">
      ${
        orders.length
          ? orders
              .map(
                (order) => `
                <article class="order-card">
                  <div>
                    <h3><a href="confirmation.html?id=${order.id}">${escapeHtml(order.id)}</a></h3>
                    <p>${new Date(order.created).toLocaleDateString()} · ${escapeHtml(order.fulfillment)}</p>
                  </div>
                  <strong>${formatMoney(order.totals.total)}</strong>
                </article>`
              )
              .join("")
          : `<div class="empty-state"><p>No orders yet for this email.</p></div>`
      }
    </div>`;
  document.getElementById("logout-btn").addEventListener("click", () => {
    Store.logout();
    window.location.href = "index.html";
  });
}
