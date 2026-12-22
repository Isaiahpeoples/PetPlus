const SHOP = {
  addressLines: ["418 W Olive Ave", "Burbank, CA 91502"],
  email: "petplus@outlook.com",
  phone: "(818) 555-0164",
  phoneHref: "tel:+18185550164",
  hours: "Monday–Saturday, 9 AM – 7 PM",
  sunday: "Sunday, 10 AM – 4 PM",
};

const NAV_LINKS = [
  { href: "index.html", label: "Home", match: ["", "index.html"] },
  { href: "products.html", label: "Products", match: ["products.html", "product.html"] },
  { href: "services.html", label: "Services", match: ["services.html"] },
  { href: "gallery.html", label: "Gallery", match: ["gallery.html", "gallery-2.html"] },
  { href: "about.html", label: "About", match: ["about.html"] },
  { href: "contact.html", label: "Contact", match: ["contact.html"] },
];

function currentPage() {
  const file = window.location.pathname.split("/").pop() || "index.html";
  return decodeURIComponent(file).toLowerCase();
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function mountLayout() {
  const page = currentPage();
  const session = Store.getSession();
  const accountHref = session ? "account.html" : "login.html";
  const accountLabel = session ? session.name.split(" ")[0] : "Login";
  const nav = document.querySelector("nav.navbar");
  if (nav) {
    nav.innerHTML = `
      <div class="nav-center">
        <div class="nav-header">
          <a href="index.html"><img src="./images/logo.svg" class="nav-logo" alt="Pet Plus"></a>
          <div class="nav-header-actions">
            <a class="cart-link" href="cart.html" aria-label="Cart">
              <i class="fas fa-shopping-bag"></i>
              <span class="cart-count" data-cart-count hidden>0</span>
            </a>
            <button type="button" class="nav-toggle" id="nav-toggle" data-bound="1" aria-expanded="false" aria-controls="nav-links">
              <i class="fas fa-bars"></i>
            </button>
          </div>
        </div>
        <ul class="nav-links" id="nav-links">
          ${NAV_LINKS.map((link) => {
            const active = link.match.includes(page) ? " active" : "";
            return `<li><a href="${link.href}" class="nav-link${active}">${link.label}</a></li>`;
          }).join("")}
          <li><a href="${accountHref}" class="nav-link${["login.html", "register.html", "account.html"].includes(page) ? " active" : ""}">${escapeHtml(accountLabel)}</a></li>
        </ul>
      </div>
    `;
  }

  const footer = document.querySelector("footer.footer");
  if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = `
      <div class="footer-grid">
        <div>
          <img src="./images/logo.svg" class="footer-logo" alt="Pet Plus">
          <p>Food, toys, and habitats for the animals who share the house.</p>
        </div>
        <div>
          <h3>Visit</h3>
          <p>${SHOP.addressLines.join("<br>")}</p>
          <p>${SHOP.hours}<br>${SHOP.sunday}</p>
        </div>
        <div>
          <h3>Explore</h3>
          <ul class="footer-links">
            ${NAV_LINKS.map((link) => `<li><a class="footer-link" href="${link.href}">${link.label}</a></li>`).join("")}
          </ul>
        </div>
        <div>
          <h3>Contact Us!</h3>
          <p><a href="${SHOP.phoneHref}">${SHOP.phone}</a></p>
          <p><a href="mailto:${SHOP.email}">${SHOP.email}</a></p>
        </div>
      </div>
      <ul class="footer-icons">
        <li><a href="https://www.facebook.com" target="_blank" class="footer-icon" aria-label="Facebook"><i class="fab fa-facebook"></i></a></li>
        <li><a href="https://www.twitter.com" target="_blank" class="footer-icon" aria-label="Twitter"><i class="fab fa-twitter"></i></a></li>
        <li><a href="https://www.instagram.com" target="_blank" class="footer-icon" aria-label="Instagram"><i class="fab fa-instagram"></i></a></li>
      </ul>
      <p class="copyright">copyright &copy; Pet Plus <span id="date">${year}</span>. all rights reserved</p>
    `;
  }

  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("show-links");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        links.classList.remove("show-links");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        links.classList.remove("show-links");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }
  updateCartBadge();
}

function updateCartBadge() {
  const count = Store.cartCount();
  document.querySelectorAll("[data-cart-count]").forEach((badge) => {
    badge.textContent = String(count);
    badge.hidden = count === 0;
  });
}

mountLayout();
window.addEventListener("petplus-store", () => {
  updateCartBadge();
  const session = Store.getSession();
  const accountLink = document.querySelector('#nav-links a[href="account.html"], #nav-links a[href="login.html"]');
  if (accountLink) {
    accountLink.textContent = session ? session.name.split(" ")[0] : "Login";
    accountLink.href = session ? "account.html" : "login.html";
  }
});
