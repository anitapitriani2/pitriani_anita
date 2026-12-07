
let buku = JSON.parse(localStorage.getItem("buku")) || [
    {
        id: 1,
        judul: "Pengantar Ilmu Perpustakaan",
        penulis: "Sulistyo-Basuki",
        kategori: "Perpustakaan",
        stok: 5
    },
    {
        id: 2,
        judul: "Manajemen Perpustakaan",
        penulis: "Sutarno NS",
        kategori: "Manajemen",
        stok: 3
    }
];

let anggota = JSON.parse(localStorage.getItem("anggota")) || [];
let transaksi = JSON.parse(localStorage.getItem("transaksi")) || [];

function simpan() {
    localStorage.setItem("buku", JSON.stringify(buku));
    localStorage.setItem("anggota", JSON.stringify(anggota));
    localStorage.setItem("transaksi", JSON.stringify(transaksi));
}

function aman(teks) {
    return String(teks).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

function showPage(id) {
    document.querySelectorAll(".page").forEach(p =>
        p.classList.add("hidden")
    );

    document.getElementById(id).classList.remove("hidden");
    renderSemua();
}

function tambahBuku() {
    let judul = document.getElementById("judul").value.trim();
    let penulis = document.getElementById("penulis").value.trim();
    let kategori = document.getElementById("kategori").value.trim();
    let stok = Number(document.getElementById("stok").value);

    if (!judul || !penulis || !kategori ||
        document.getElementById("stok").value === "" ||
        !Number.isInteger(stok) || stok < 0) {
        return alert("Lengkapi data buku dengan benar!");
    }

    buku.push({
        id: Date.now(),
        judul,
        penulis,
        kategori,
        stok
    });

    simpan();
    document.getElementById("judul").value = "";
    document.getElementById("penulis").value = "";
    document.getElementById("kategori").value = "";
    document.getElementById("stok").value = "";

    renderSemua();
    alert("Buku berhasil ditambahkan!");
}

function renderBuku() {
    let cari = document.getElementById("cariBuku").value.toLowerCase();

    let hasil = buku.filter(b =>
        b.judul.toLowerCase().includes(cari) ||
        b.penulis.toLowerCase().includes(cari)
    );

    document.getElementById("tabelBuku").innerHTML =
        hasil.map((b, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${aman(b.judul)}</td>
            <td>${aman(b.penulis)}</td>
            <td>${aman(b.kategori)}</td>
            <td>${b.stok}</td>
            <td>
                <button onclick="editBuku(${b.id})">Edit</button>
                <button onclick="hapusBuku(${b.id})">Hapus</button>
            </td>
        </tr>
    `).join("");
}

function editBuku(id) {
    let b = buku.find(x => x.id === id);
    if (!b) return;

    let judul = prompt("Judul buku:", b.judul);
    if (judul === null) return;

    let penulis = prompt("Penulis:", b.penulis);
    if (penulis === null) return;

    let kategori = prompt("Kategori:", b.kategori);
    if (kategori === null) return;

    let stok = prompt("Stok:", b.stok);
    if (stok === null) return;

    stok = Number(stok);

    if (!judul.trim() || !penulis.trim() || !kategori.trim() ||
        stok < 0 || !Number.isInteger(stok)) {
        return alert("Data tidak valid!");
    }

    b.judul = judul.trim();
    b.penulis = penulis.trim();
    b.kategori = kategori.trim();
    b.stok = stok;

    simpan();
    renderSemua();
}

function hapusBuku(id) {
    if (transaksi.some(t => t.bukuId === id && t.status === "Dipinjam")) {
        return alert("Buku masih dalam transaksi peminjaman!");
    }

    if (confirm("Hapus buku ini?")) {
        buku = buku.filter(b => b.id !== id);
        simpan();
        renderSemua();
    }
}

function tambahAnggota() {
    let nama = document.getElementById("namaAnggota").value.trim();
    let nomor = document.getElementById("nomorAnggota").value.trim();

    if (!nama || !nomor) {
        return alert("Isi nama dan nomor anggota!");
    }

    if (anggota.some(a => a.nomor === nomor)) {
        return alert("Nomor anggota sudah digunakan!");
    }

    anggota.push({
        id: Date.now(),
        nama,
        nomor
    });

    simpan();
    document.getElementById("namaAnggota").value = "";
    document.getElementById("nomorAnggota").value = "";

    renderSemua();
    alert("Anggota berhasil didaftarkan!");
}

function hapusAnggota(id) {
    if (transaksi.some(t => t.anggotaId === id && t.status === "Dipinjam")) {
        return alert("Anggota masih memiliki pinjaman aktif!");
    }

    if (confirm("Hapus anggota ini?")) {
        anggota = anggota.filter(a => a.id !== id);
        simpan();
        renderSemua();
    }
}

function pinjamBuku() {
    let anggotaId = Number(document.getElementById("pilihAnggota").value);
    let bukuId = Number(document.getElementById("pilihBuku").value);

    let a = anggota.find(x => x.id === anggotaId);
    let b = buku.find(x => x.id === bukuId);

    if (!a || !b) {
        return alert("Pilih anggota dan buku!");
    }

    if (b.stok <= 0) {
        return alert("Stok buku sedang habis!");
    }

    b.stok--;

    transaksi.push({
        id: Date.now(),
        anggotaId: a.id,
        bukuId: b.id,
        nama: a.nama,
        judul: b.judul,
        tanggal: new Date().toLocaleDateString("id-ID"),
        tanggalKembali: "-",
        status: "Dipinjam"
    });

    simpan();
    renderSemua();
    alert("Peminjaman berhasil!");
}

function kembalikanBuku(id) {
    let t = transaksi.find(x => x.id === id);

    if (!t || t.status !== "Dipinjam") return;

    let b = buku.find(x => x.id === t.bukuId);

    if (b) b.stok++;

    t.status = "Dikembalikan";
    t.tanggalKembali = new Date().toLocaleDateString("id-ID");

    simpan();
    renderSemua();
    alert("Buku berhasil dikembalikan!");
}

function renderAnggota() {
    document.getElementById("tabelAnggota").innerHTML =
        anggota.map((a, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${aman(a.nama)}</td>
            <td>${aman(a.nomor)}</td>
            <td><button onclick="hapusAnggota(${a.id})">Hapus</button></td>
        </tr>
    `).join("");

    document.getElementById("pilihAnggota").innerHTML =
        '<option value="">Pilih Anggota</option>' +
        anggota.map(a =>
            `<option value="${a.id}">${aman(a.nama)}</option>`
        ).join("");
}

function renderPinjam() {
    document.getElementById("pilihBuku").innerHTML =
        '<option value="">Pilih Buku</option>' +
        buku.filter(b => b.stok > 0).map(b =>
            `<option value="${b.id}">${aman(b.judul)} (Stok: ${b.stok})</option>`
        ).join("");

    document.getElementById("tabelPinjam").innerHTML =
        transaksi.filter(t => t.status === "Dipinjam").map(t => `
        <tr>
            <td>${aman(t.nama)}</td>
            <td>${aman(t.judul)}</td>
            <td>${aman(t.tanggal)}</td>
            <td>${aman(t.status)}</td>
            <td>
                <button onclick="kembalikanBuku(${t.id})">
                    Kembalikan
                </button>
            </td>
        </tr>
    `).join("");

    document.getElementById("tabelRiwayat").innerHTML =
        transaksi.map(t => `
        <tr>
            <td>${aman(t.nama)}</td>
            <td>${aman(t.judul)}</td>
            <td>${aman(t.tanggal)}</td>
            <td>${aman(t.tanggalKembali)}</td>
            <td>${aman(t.status)}</td>
        </tr>
    `).join("");
}

function renderDashboard() {
    document.getElementById("totalBuku").textContent =
        buku.reduce((total, b) => total + b.stok, 0);

    document.getElementById("totalAnggota").textContent =
        anggota.length;

    document.getElementById("totalPinjam").textContent =
        transaksi.filter(t => t.status === "Dipinjam").length;
}

function renderSemua() {
    renderBuku();
    renderAnggota();
    renderPinjam();
    renderDashboard();
}

renderSemua();
