const WHATSAPP_NUMBER = '919029146070';
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('.order-button').forEach((button) => {
  button.addEventListener('click', () => {
    const product = button.dataset.name;
    const price = button.dataset.price;
    const message = `Hi Wristora, I'm interested in the ${product} listed at ₹${price}. Please share availability and more details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
});

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
document.querySelectorAll('.gallery-thumb').forEach((button) => {
  button.addEventListener('click', () => {
    const mainImage = document.getElementById(button.dataset.main);
    if (!mainImage) return;
    mainImage.src = button.dataset.image;
    button.parentElement.querySelectorAll('.gallery-thumb').forEach((thumb) => thumb.classList.toggle('active', thumb === button));
  });
});
document.querySelectorAll('.image-expand').forEach((button) => {
  button.addEventListener('click', () => {
    const mainImage = document.getElementById(button.dataset.main);
    if (!mainImage) return;
    lightboxImage.src = mainImage.src;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLightbox(); });
