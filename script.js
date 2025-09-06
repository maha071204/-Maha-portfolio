// Add current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Simple scroll animation
window.addEventListener("scroll", () => {
  document.querySelectorAll(".section").forEach((sec) => {
    let pos = sec.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
});