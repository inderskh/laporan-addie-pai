document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.page-section');
  const navLinks = document.querySelectorAll('.nav-link[data-target]');
  const dropdownItems = document.querySelectorAll('.dropdown-item[data-target]');
  const actionButtons = document.querySelectorAll('[data-target]');
  const addieDropdown = document.getElementById('addieDropdown');
  const addieTrigger = document.getElementById('addieTrigger');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  const addieSteps = ['analyze', 'design', 'development', 'implementation', 'evaluation'];

  function showSection(targetId) {
    const targetSection = document.getElementById(targetId);
    if (!targetSection) return;

    // Tampilkan section aktif
    sections.forEach((sec) => sec.classList.remove('active'));
    targetSection.classList.add('active');

    // Reset status aktif pada semua tombol navigasi
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.target === targetId);
    });

    dropdownItems.forEach((item) => {
      item.classList.toggle('active', item.dataset.target === targetId);
    });

    // Tandai tombol induk ADDIE aktif jika salah satu sub-tahap dipilih
    if (addieTrigger) {
      addieTrigger.classList.toggle('active', addieSteps.includes(targetId));
    }

    // Tutup dropdown & menu mobile setelah klik
    if (addieDropdown) addieDropdown.classList.remove('open');
    if (navMenu) navMenu.classList.remove('open');

    // Scroll ke atas secara halus
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Event klik untuk semua tombol/link yang memiliki data-target
  actionButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const targetId = btn.dataset.target;
      if (targetId) {
        e.preventDefault();
        showSection(targetId);
      }
    });
  });

  // Toggle Dropdown Implementasi ADDIE
  if (addieTrigger && addieDropdown) {
    addieTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      addieDropdown.classList.toggle('open');
    });
  }

  // Tutup dropdown saat klik di luar menu
  document.addEventListener('click', (e) => {
    if (addieDropdown && !addieDropdown.contains(e.target)) {
      addieDropdown.classList.remove('open');
    }
  });

  // Toggle Menu Mobile (Hamburger)
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  // Lightbox Pratinjau Foto Dokumentasi
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryImages = document.querySelectorAll('.gallery-item img');

  galleryImages.forEach((img) => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxCaption.textContent = img.alt;
      lightbox.classList.add('open');
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('open');
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('open');
      }
    });
  }
});