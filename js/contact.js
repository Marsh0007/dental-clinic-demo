document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.querySelector(".contact-form");
  const contactToast = document.getElementById("contactToast");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      if (contactToast) {
        contactToast.classList.add("show");

        setTimeout(() => {
          contactToast.classList.remove("show");
        }, 3000);
      }

      contactForm.reset();
    });
  }

  console.log("SmileCare contact page loaded.");
});