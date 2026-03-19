// Navbar scroll
  const nav = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  });
  // Mobile menu
  function openMenu() { document.getElementById("mobileMenu").classList.add("open"); }
  function closeMenu() { document.getElementById("mobileMenu").classList.remove("open"); }