const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const reveals = document.querySelectorAll(".reveal");
reveals.forEach((element, index) => {
  window.setTimeout(() => element.classList.add("visible"), 100 + index * 90);
});

const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxCaption = lightbox?.querySelector("figcaption");
let galleryIndex = 0;

function openGallery(index) {
  galleryIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[galleryIndex];
  const image = item.querySelector("img");
  const caption = item.querySelector("em")?.textContent || "";

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = caption;
  if (!lightbox.open) lightbox.showModal();
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => openGallery(index));
});

document.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox.close());
document.querySelector(".lightbox-prev")?.addEventListener("click", () => openGallery(galleryIndex - 1));
document.querySelector(".lightbox-next")?.addEventListener("click", () => openGallery(galleryIndex + 1));

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.addEventListener("keydown", (event) => {
  if (!lightbox?.open) return;
  if (event.key === "ArrowLeft") openGallery(galleryIndex - 1);
  if (event.key === "ArrowRight") openGallery(galleryIndex + 1);
});
