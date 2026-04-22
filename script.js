function toggleMenu() {
  const menu = document.getElementById("nav-links");
  menu.classList.toggle("show");
}

// smooth scroll (kept from before but cleaner)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });

    // auto-close menu on mobile after click
    document.getElementById("nav-links").classList.remove("show");
  });
});