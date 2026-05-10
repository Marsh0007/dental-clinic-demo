async function loadComponent(path, targetId) {
  const target = document.getElementById(targetId);

  if (!target) return;

  try {
    const response = await fetch(path);
    const data = await response.text();
    target.innerHTML = data;

    if (targetId === "navbar") {
      setupMobileMenu();
      setActiveNavLink();
    }
  } catch (error) {
    console.error(`Error loading component from ${path}:`, error);
  }
}

function setupMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  const navItems = navLinks.querySelectorAll("a");
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

function setActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach((link) => {
    const page = link.getAttribute("data-page");
    if (page === currentPage) {
      link.classList.add("active");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadComponent("components/navbar.html", "navbar");
  loadComponent("components/footer.html", "footer");
});