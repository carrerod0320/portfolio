// Slide-out Menu Drawer Controls
const menuToggle = document.getElementById("menu-toggle");
const navDrawer = document.getElementById("nav-drawer");
const closeDrawerBtn = document.getElementById("close-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerLinks = document.querySelectorAll(".drawer-link");

function openDrawer() {
  navDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
  navDrawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  navDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
  navDrawer.setAttribute("aria-hidden", "true");
}

if (menuToggle) menuToggle.addEventListener("click", openDrawer);
if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeDrawer);
if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);
drawerLinks.forEach(link => link.addEventListener("click", closeDrawer));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDrawer();
  }
});
