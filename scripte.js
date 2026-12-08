
// ==============================
// 1. NAVIGASI ANTAR HALAMAN
// ==============================

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.page-section');
const navbar = document.getElementById('navbar');

function showPage(pageId) {
    const target = document.getElementById(pageId);

    if (!target || !target.classList.contains('page-section')) {
        return;
    }

    // Menyembunyikan semua halaman
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Menampilkan halaman yang dipilih
    target.classList.add('active');

    // Mengubah menu aktif
    navLinks.forEach(link => {
        link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + pageId
        );
    });

    // Menutup menu HP
    navbar.classList.remove('show');

    // Kembali ke bagian atas
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Klik menu navigasi
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(event) {
        const pageId = this.getAttribute('href').substring(1);

        if (document.getElementById(pageId)?.classList.contains('page-section')) {
            event.preventDefault();
            history.pushState(null, '', '#' + pageId);
            showPage(pageId);
        }
    });
});

// Navigasi tombol Back dan Forward browser
window.addEventListener('popstate', function() {
    const pageId = location.hash.substring(1) || 'beranda';
    showPage(pageId);
});

// Membuka halaman berdasarkan URL
const initialPage = location.hash.substring(1) || 'beranda';
showPage(initialPage);


// ==============================
// 2. MENU RESPONSIVE
// ==============================

const menuToggle = document.getElementById('menuToggle');

menuToggle.addEventListener('click', function() {
    navbar.classList.toggle('show');
});


// ==============================
// 3. PENCARIAN KOLEKSI
// ==============================

const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const collectionCards = document.querySelectorAll('.collection-card');
const noResults = document.getElementById('noResults');

function searchCollection() {

    const keyword = searchInput.value.toLowerCase().trim();

    let found = 0;

    collectionCards.forEach(card => {

        const title = card.innerText.toLowerCase();
        const category = card.dataset.search.toLowerCase();

        if (title.includes(keyword) || category.includes(keyword)) {
            card.style.display = '';
            found++;
        } else {
            card.style.display = 'none';
        }

    });

    noResults.hidden = found !== 0;
}

// Klik tombol cari
searchButton.addEventListener('click', searchCollection);

// Pencarian langsung saat mengetik
searchInput.addEventListener('input', searchCollection);

// Tekan Enter untuk mencari
searchInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        searchCollection();
    }
});


// ==============================
// 4. FORMULIR EMAIL
// ==============================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('emailPengirim').value.trim();
    const subjek = document.getElementById('subjek').value.trim();
    const pesan = document.getElementById('pesan').value.trim();

    if (!nama || !email || !subjek || !pesan) {
        formMessage.textContent = 'Mohon lengkapi semua kolom.';
        return;
    }

    // Menyiapkan isi email
    const tujuan = 'layanan@perpusnas.go.id';

    const isiEmail =
        'Nama: ' + nama + '\n' +
        'Email: ' + email + '\n\n' +
        'Pesan:\n' + pesan;

    const linkEmail =
        'mailto:' + tujuan +
        '?subject=' + encodeURIComponent(subjek) +
        '&body=' + encodeURIComponent(isiEmail);

    formMessage.textContent =
        'Membuka aplikasi email untuk mengirim pesan...';

    // Membuka aplikasi email pengguna
    window.location.href = linkEmail;

});


// ==============================
// 5. TAHUN OTOMATIS FOOTER
// ==============================

document.getElementById('currentYear').textContent =
    new Date().getFullYear();


// ==============================
// 6. EFEK SAAT HALAMAN DIBUKA
// ==============================

window.addEventListener('load', function() {
    console.log('Website Perpustakaan Nasional berhasil dimuat!');
});
