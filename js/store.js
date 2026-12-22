const Store = (() => {
  const CART_KEY = "petplus-cart";
  const USERS_KEY = "petplus-users";
  const SESSION_KEY = "petplus-session";
  const ORDERS_KEY = "petplus-orders";
  const PROMO_KEY = "petplus-promo";
  const TAX_RATE = 0.0825;
  const SHIPPING_FEE = 6;
  const FREE_SHIPPING_AT = 50;
  const DEMO_USER = {
    name: "Demo Parker",
    email: "demo@petplus.com",
    password: "pets123",
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event("petplus-store"));
  }

  function clampQty(qty) {
    return Math.max(1, Math.min(24, Number(qty) || 1));
  }

  return {
    DEMO_USER,
    TAX_RATE,
    SHIPPING_FEE,
    FREE_SHIPPING_AT,
    getCart() {
      return read(CART_KEY, []);
    },
    cartDetailed() {
      return this.getCart()
        .map((line) => {
          const product = getProduct(line.id);
          if (!product) return null;
          return { ...product, qty: line.qty };
        })
        .filter(Boolean);
    },
    cartCount() {
      return this.getCart().reduce((total, line) => total + line.qty, 0);
    },
    addItem(id, qty) {
      if (!getProduct(id)) return;
      const cart = this.getCart();
      const line = cart.find((item) => item.id === id);
      const nextQty = clampQty(qty);
      if (line) line.qty = Math.min(24, line.qty + nextQty);
      else cart.push({ id, qty: nextQty });
      write(CART_KEY, cart);
    },
    setQty(id, qty) {
      const cart = this.getCart()
        .map((line) => (line.id === id ? { ...line, qty: clampQty(qty) } : line));
      write(CART_KEY, cart);
    },
    removeItem(id) {
      write(CART_KEY, this.getCart().filter((line) => line.id !== id));
    },
    clearCart() {
      write(CART_KEY, []);
    },
    getPromo() {
      return sessionStorage.getItem(PROMO_KEY) || "";
    },
    setPromo(code) {
      const next = String(code || "").trim().toUpperCase();
      if (!next) {
        sessionStorage.removeItem(PROMO_KEY);
        window.dispatchEvent(new Event("petplus-store"));
        return { ok: true, message: "Promo removed." };
      }
      if (next !== "PET10") {
        return { ok: false, message: "That code is not active. Try PET10." };
      }
      sessionStorage.setItem(PROMO_KEY, next);
      window.dispatchEvent(new Event("petplus-store"));
      return { ok: true, message: "PET10 applied. 10% off." };
    },
    totals(ship) {
      const subtotal = this.cartDetailed().reduce((sum, item) => sum + item.price * item.qty, 0);
      const discount = this.getPromo() === "PET10" ? subtotal * 0.1 : 0;
      const afterDiscount = subtotal - discount;
      const shippingFee = ship && afterDiscount > 0 && afterDiscount < FREE_SHIPPING_AT ? SHIPPING_FEE : 0;
      const tax = (afterDiscount + shippingFee) * TAX_RATE;
      const total = afterDiscount + shippingFee + tax;
      return { subtotal, discount, shippingFee, tax, total };
    },
    getSession() {
      return read(SESSION_KEY, null);
    },
    login(email, password) {
      const normalized = String(email || "").trim().toLowerCase();
      const user =
        normalized === DEMO_USER.email && password === DEMO_USER.password
          ? { ...DEMO_USER }
          : read(USERS_KEY, []).find((entry) => entry.email === normalized && entry.password === password);
      if (!user) return { ok: false, message: "That email and password do not match an account in this browser." };
      write(SESSION_KEY, { name: user.name, email: user.email });
      return { ok: true };
    },
    register(name, email, password) {
      const normalized = String(email || "").trim().toLowerCase();
      const users = read(USERS_KEY, []);
      if (normalized === DEMO_USER.email || users.some((user) => user.email === normalized)) {
        return { ok: false, message: "An account with that email is already in this browser." };
      }
      users.push({ name: String(name || "").trim(), email: normalized, password });
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      write(SESSION_KEY, { name: String(name || "").trim(), email: normalized });
      return { ok: true };
    },
    logout() {
      localStorage.removeItem(SESSION_KEY);
      window.dispatchEvent(new Event("petplus-store"));
    },
    getOrders() {
      return read(ORDERS_KEY, []);
    },
    placeOrder(details) {
      const order = {
        id: `PP-${Math.floor(10000 + Math.random() * 90000)}`,
        name: details.name,
        email: String(details.email || "").trim().toLowerCase(),
        phone: details.phone,
        fulfillment: details.fulfillment,
        date: details.date,
        address: details.address || "",
        items: this.cartDetailed(),
        totals: this.totals(details.fulfillment === "shipping"),
        created: new Date().toISOString(),
      };
      const orders = this.getOrders();
      orders.unshift(order);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      this.clearCart();
      sessionStorage.removeItem(PROMO_KEY);
      window.dispatchEvent(new Event("petplus-store"));
      return order;
    },
  };
})();

function showToast(message) {
  const toast = document.createElement("p");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2400);
}
