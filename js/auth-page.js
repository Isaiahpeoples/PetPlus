const form = document.getElementById("auth-form");
const message = document.getElementById("auth-message");

if (Store.getSession() && !window.location.pathname.endsWith("register.html")) {
  window.location.href = "account.html";
}

function nextPage() {
  const next = new URLSearchParams(window.location.search).get("next") || "account.html";
  if (/^[a-z0-9-]+\.html$/i.test(next)) return next;
  return "account.html";
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const mode = form.dataset.auth;
    const result =
      mode === "register"
        ? registerAccount(data)
        : Store.login(data.get("email"), data.get("password"));
    if (!result.ok) {
      message.textContent = result.message;
      return;
    }
    window.location.href = nextPage();
  });
}

function registerAccount(data) {
  const password = String(data.get("password") || "");
  if (password !== String(data.get("confirm") || "")) {
    return { ok: false, message: "Those passwords do not match." };
  }
  return Store.register(data.get("name"), data.get("email"), password);
}
