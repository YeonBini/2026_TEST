const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const sideMenu = document.getElementById("sideMenu");
const overlay = document.getElementById("overlay");

const openPanel = () => {
  sideMenu.classList.add("open");
  overlay.classList.add("open");
  sideMenu.setAttribute("aria-hidden", "false");
};

const closePanel = () => {
  sideMenu.classList.remove("open");
  overlay.classList.remove("open");
  sideMenu.setAttribute("aria-hidden", "true");
};

openMenu.addEventListener("click", openPanel);
closeMenu.addEventListener("click", closePanel);
overlay.addEventListener("click", closePanel);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePanel();
  }
});
