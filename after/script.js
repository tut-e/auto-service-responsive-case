document.addEventListener("DOMContentLoaded", () => {
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const menuOverlay = document.getElementById("menuOverlay");
  const navLinks = mobileMenu.querySelectorAll("a");
  const bookingForm = document.getElementById("bookingForm");

  function toggleMenu(forceClose = false) {
    const isActive = forceClose
      ? false
      : !mobileMenu.classList.contains("active");

    mobileMenu.classList.toggle("active", isActive);
    burgerBtn.classList.toggle("active", isActive);
    menuOverlay.classList.toggle("active", isActive);
    document.body.classList.toggle("no-scroll", isActive);
    burgerBtn.setAttribute("aria-expanded", String(isActive));
  }

  burgerBtn.addEventListener("click", () => toggleMenu());
  menuOverlay.addEventListener("click", () => toggleMenu(true));

  // Закрытие меню при клике на любую ссылку внутри него
  navLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(true));
  });

  // Закрытие по клавише Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("active")) {
      toggleMenu(true);
    }
  });

  // Имитация отправки формы для живого демо
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      submitBtn.textContent = "Заявка отправлена ✓";
      submitBtn.style.backgroundColor = "#16a34a";
      bookingForm.reset();

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.backgroundColor = "";
      }, 3000);
    });
  }
});
