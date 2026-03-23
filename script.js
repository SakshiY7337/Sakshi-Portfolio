const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".navbar ul");
const navLinks = document.querySelectorAll(".navbar ul li a");

// Toggle menu (mobile)
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

// Close menu after clicking link
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

// Active link on scroll
window.addEventListener("scroll", () => {
  let current = "";

  document.querySelectorAll("section").forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.parentElement.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.parentElement.classList.add("active");
    }
  });
});