const lightboxDesc = document.getElementById('lightboxDesc');
const images = document.querySelectorAll('.gallery img');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeBtn = document.querySelector('.close');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let current = 0;

// Show selected image in lightbox
images.forEach((img, index) => {
  img.addEventListener('click', () => {
    current = index;
    showImage();
  });
});

function showImage() {
  const img = images[current];
  lightboxImage.src = img.src;
  lightboxDesc.textContent = img.getAttribute('data-desc'); // show description
  lightbox.classList.remove('hidden');
}

nextBtn.addEventListener('click', () => {
  current = (current + 1) % images.length;
  showImage();
});

prevBtn.addEventListener('click', () => {
  current = (current - 1 + images.length) % images.length;
  showImage();
});

closeBtn.addEventListener('click', () => {
  lightbox.classList.add('hidden');
});

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.add('hidden');
  }
});
