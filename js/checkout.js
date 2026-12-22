const root = document.getElementById("checkout-root");

function localToday() {
  const today = new Date();
  const local = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function renderCheckout() {
  const items = Store.cartDetailed();
  if (!items.length) {
    root.innerHTML = `
      <div class="empty-state">
        <h1>Nothing to check out</h1>
        <a class="btn" href="products.html">Browse products</a>
      </div>`;
    return;
  }
  const session = Store.getSession();
  const name = session ? session.name : "Demo Parker";
  const email = session ? session.email : "demo@petplus.com";
  const minDate = localToday();
  root.innerHTML = `
    <form class="checkout-layout" id="checkout-form">
      <div class="stack-card">
        <h1>Checkout</h1>
        <p>This is a test checkout. No card is charged.</p>
        <label>Name<input name="name" required value="${escapeHtml(name)}" autocomplete="name"></label>
        <label>Email<input name="email" type="email" required value="${escapeHtml(email)}" autocomplete="email"></label>
        <label>Phone<input name="phone" type="tel" required value="(818) 555-0164" autocomplete="tel"></label>
        <label>Ready date<input name="date" type="date" required min="${minDate}" value="${minDate}"></label>
        <fieldset class="choice-row">
          <legend>How should we hand it off?</legend>
          <label><input type="radio" name="fulfillment" value="pickup" checked> Store pickup, free</label>
          <label><input type="radio" name="fulfillment" value="shipping"> Ship it, $6 or free over $50</label>
        </fieldset>
        <label id="address-label" hidden>Shipping address
          <input name="address" value="418 W Olive Ave, Burbank, CA 91502" autocomplete="street-address">
        </label>
        <h2>Test payment</h2>
        <label>Name on card<input name="cardName" required value="${escapeHtml(name)}" autocomplete="cc-name"></label>
        <label>Card number<input name="card" required inputmode="numeric" autocomplete="cc-number" value="4242 4242 4242 4242" maxlength="19"></label>
        <div class="field-grid">
          <label>Expiry<input name="expiry" required inputmode="numeric" autocomplete="cc-exp" value="12/28" placeholder="MM/YY" maxlength="5"></label>
          <label>CVC<input name="cvc" required inputmode="numeric" autocomplete="cc-csc" value="123" maxlength="4"></label>
        </div>
        <p id="pay-message" class="form-message is-error"></p>
        <button class="btn" type="submit">Place test order</button>
      </div>
      <aside class="summary-card" id="checkout-summary"></aside>
    </form>`;

  const form = document.getElementById("checkout-form");
  const addressLabel = document.getElementById("address-label");
  const addressInput = form.elements.address;
  const card = form.elements.card;
  const expiry = form.elements.expiry;

  function selectedShip() {
    return form.elements.fulfillment.value === "shipping";
  }

  function paintSummary() {
    const totals = Store.totals(selectedShip());
    addressLabel.hidden = !selectedShip();
    addressInput.required = selectedShip();
    document.getElementById("checkout-summary").innerHTML = `
      <h2>Your order</h2>
      <ul class="summary-items">
        ${items.map((item) => `<li><span>${escapeHtml(item.title)} × ${item.qty}</span><span>${formatMoney(item.price * item.qty)}</span></li>`).join("")}
      </ul>
      <div class="totals">
        <div><span>Subtotal</span><span>${formatMoney(totals.subtotal)}</span></div>
        <div><span>Promo</span><span>-${formatMoney(totals.discount)}</span></div>
        <div><span>Shipping</span><span>${formatMoney(totals.shippingFee)}</span></div>
        <div><span>Tax (8.25%)</span><span>${formatMoney(totals.tax)}</span></div>
        <div class="grand"><span>Total</span><span>${formatMoney(totals.total)}</span></div>
      </div>`;
  }

  form.elements.fulfillment.forEach((input) => input.addEventListener("change", paintSummary));
  card.addEventListener("input", () => {
    const digits = card.value.replace(/\D/g, "").slice(0, 16);
    card.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
  });
  expiry.addEventListener("input", () => {
    const digits = expiry.value.replace(/\D/g, "").slice(0, 4);
    expiry.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = document.getElementById("pay-message");
    const data = new FormData(form);
    const digits = String(data.get("card")).replace(/\D/g, "");
    const exp = String(data.get("expiry"));
    const match = exp.match(/^(\d{2})\/(\d{2})$/);
    const now = new Date();
    let expiryOk = false;
    if (match) {
      const month = Number(match[1]);
      const year = 2000 + Number(match[2]);
      expiryOk = month >= 1 && month <= 12 && (year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1));
    }
    if (digits !== "4242424242424242") {
      message.textContent = "This demo only approves the test card 4242 4242 4242 4242.";
      return;
    }
    if (!expiryOk || String(data.get("cvc")).trim().length < 3) {
      message.textContent = "Enter a future expiry and a 3-digit CVC.";
      return;
    }
    const order = Store.placeOrder({
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      date: data.get("date"),
      fulfillment: data.get("fulfillment"),
      address: selectedShip() ? data.get("address") : "",
    });
    window.location.href = `confirmation.html?id=${order.id}`;
  });

  paintSummary();
}

renderCheckout();
