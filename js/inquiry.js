document.querySelectorAll("[data-inquiry]").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    if (!data.get("topic") && form.dataset.topic) data.set("topic", form.dataset.topic);
    const record = Object.fromEntries(data.entries());
    const button = form.querySelector('[type="submit"]');
    if (button) button.disabled = true;
    try {
      const response = await fetch("https://formspree.io/f/xkgweolk", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Form was not accepted");
      form.innerHTML = `<p class="form-message">Thanks. Pet Plus has your note and will write back.</p>`;
    } catch (error) {
      const saved = JSON.parse(localStorage.getItem("petplus-inquiries") || "[]");
      record.savedAt = new Date().toISOString();
      saved.push(record);
      localStorage.setItem("petplus-inquiries", JSON.stringify(saved));
      form.innerHTML = `<p class="form-message">We saved your note in this browser. The form service did not accept it just now.</p>`;
    }
  });
});
