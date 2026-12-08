// Menu navigasi untuk tampilan desktop dan ponsel
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });
}

// Tahun otomatis pada bagian footer
const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Pencarian dan filter koleksi
const searchInput = document.getElementById('searchCollection');
const categoryFilter = document.getElementById('categoryFilter');
const collectionList = document.getElementById('collectionList');
const resultCount = document.getElementById('resultCount');

function filterCollections() {
  if (!collectionList) return;
  const keyword = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const cards = collectionList.querySelectorAll('.collection-card');
  let visible = 0;

  cards.forEach(card => {
    const matchesText = card.textContent.toLowerCase().includes(keyword);
    const matchesCategory = category === 'semua' || card.dataset.category === category;
    const show = matchesText && matchesCategory;
    card.hidden = !show;
    if (show) visible++;
  });

  resultCount.textContent = `${visible} koleksi ditemukan.`;
}
if (searchInput && categoryFilter) {
  searchInput.addEventListener('input', filterCollections);
  categoryFilter.addEventListener('change', filterCollections);
  filterCollections();
}

// Form email: validasi dasar lalu buka aplikasi email pengguna (mailto)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const recipient = 'info@perpusnas.go.id'; // Periksa kembali alamat tujuan resmi sebelum digunakan.
    const body = `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`;
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const status = document.getElementById('formStatus');
    status.textContent = 'Aplikasi email akan dibuka. Periksa kembali alamat tujuan sebelum mengirim pesan.';
    window.location.href = mailto;
  });
}
