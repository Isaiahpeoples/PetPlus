const shopRoot = document.querySelector("[data-shop]");
const filterRoot = document.querySelector(".btn-container");

if (shopRoot && filterRoot) {
  let active = "all";

  function renderShop() {
    const items = active === "all" ? PRODUCTS : PRODUCTS.filter((product) => product.category === active);
    filterRoot.innerHTML = CATEGORIES.map((category) => {
      const pressed = category === active ? " is-active" : "";
      return `<button type="button" class="filter-btn${pressed}" data-filter="${category}">${category}</button>`;
    }).join("");
    shopRoot.innerHTML = items
      .map(
        (product) => `
        <article class="menu-item">
          <a class="photo-link" href="product.html?id=${product.id}">
            <img src="${product.img}" class="photo" alt="${escapeHtml(product.title)}">
          </a>
          <div class="item-info">
            <header>
              <h4><a href="product.html?id=${product.id}">${escapeHtml(product.title)}</a></h4>
              <h4 class="price">${formatMoney(product.price)}</h4>
            </header>
            <p class="item-text">${escapeHtml(product.desc)}</p>
            <div class="card-actions">
              <a class="btn ghost-btn" href="product.html?id=${product.id}">View</a>
              <button class="btn" type="button" data-add="${product.id}">Add</button>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  filterRoot.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    active = button.dataset.filter;
    renderShop();
  });

  shopRoot.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (!button) return;
    Store.addItem(button.dataset.add, 1);
    const product = getProduct(button.dataset.add);
    showToast(`${product.title} added to the cart`);
  });

  renderShop();
}
