document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const form = document.getElementById("contactForm");
  const message = document.getElementById("formMessage");

  if (form && message) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = /** @type {HTMLInputElement} */ (document.getElementById("name"));
      const email = /** @type {HTMLInputElement} */ (document.getElementById("email"));
      const text = /** @type {HTMLTextAreaElement} */ (document.getElementById("message"));

      if (!name.value.trim() || !email.value.trim() || !text.value.trim()) {
        message.textContent = "Iltimos, barcha maydonlarni to‘ldiring.";
        message.classList.remove("success");
        message.classList.add("error");
        return;
      }

      message.textContent = "Xabaringiz muvaffaqiyatli yuborildi (demo).";
      message.classList.remove("error");
      message.classList.add("success");
      form.reset();
    });
  }
});

