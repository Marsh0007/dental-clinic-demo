document.addEventListener("DOMContentLoaded", () => {
  const bookingForm = document.querySelector(".booking-form");
  const bookingToast = document.getElementById("bookingToast");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      if (bookingToast) {
        bookingToast.classList.add("show");

        setTimeout(() => {
          bookingToast.classList.remove("show");
        }, 3000);
      }

      bookingForm.reset();
    });
  }

  console.log("SmileCare booking page loaded.");
});