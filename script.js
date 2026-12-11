
// ==========================================
// DATA MENU LAVERA
// ==========================================

const daftarMenu = [
  {
    id: 1,
    nama: "Kue Stroberi",
    kategori: "kue",
    deskripsi: "Kue lembut dengan krim dan potongan stroberi segar.",
    harga: 28000,
    gambar: "assets/kue-stroberi.jpg"
  },
  {
    id: 2,
    nama: "Donat Cokelat",
    kategori: "kue",
    deskripsi: "Donat empuk dengan lapisan cokelat yang lezat.",
    harga: 15000,
    gambar: "assets/donat-cokelat.jpg"
  },
  {
    id: 3,
    nama: "Puding Karamel",
    kategori: "penutup",
    deskripsi: "Puding lembut dengan saus karamel manis.",
    harga: 18000,
    gambar: "assets/puding-karamel.jpg"
  },
  {
    id: 4,
    nama: "Brownies Cokelat",
    kategori: "penutup",
    deskripsi: "Brownies lembut dengan rasa cokelat yang pekat.",
    harga: 22000,
    gambar: "assets/brownies.jpg"
  },
  {
    id: 5,
    nama: "Es Kopi Susu",
    kategori: "minuman",
    deskripsi: "Perpaduan kopi dan susu yang menyegarkan.",
    harga: 20000,
    gambar: "assets/eskopisusu.jpg"
  },
  {
    id: 6,
    nama: "Teh Lemon",
    kategori: "minuman",
    deskripsi: "Teh segar dengan perasan lemon.",
    harga: 15000,
    gambar: "assets/tehlemon.jpg"
  },
  {
    id: 7,
    nama: "Cokelat Dingin",
    kategori: "minuman",
    deskripsi: "Minuman cokelat dengan rasa manis dan lembut.",
    harga: 18000,
    gambar: "assets/cokelatdingin.jpg"
  },
  {
    id: 8,
    nama: "Jus Stroberi",
    kategori: "minuman",
    deskripsi: "Jus stroberi segar dengan rasa manis alami.",
    harga: 17000,
    gambar: "assets/jusstroberi.jpg"
  }
];


// ==========================================
// PENGATURAN PENYIMPANAN
// ==========================================

const KUNCI_KERANJANG = "keranjangLavera";
const KUNCI_RIWAYAT = "riwayatPesananLavera";

let kategoriTerpilih = "semua";

function ambilData(kunci) {
  try {
    return JSON.parse(localStorage.getItem(kunci)) || [];
  } catch (error) {
    return [];
  }
}

let keranjang = ambilData(KUNCI_KERANJANG);


// ==========================================
// FORMAT RUPIAH
// ==========================================

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(angka);
}


// ==========================================
// SIMPAN KERANJANG
// ==========================================

function simpanKeranjang() {
  localStorage.setItem(
    KUNCI_KERANJANG,
    JSON.stringify(keranjang)
  );
}


// ==========================================
// MEMBUAT KARTU PRODUK
// FOTO PRODUK TETAP ADA
// ==========================================

function buatKartuProduk(produk) {
  return `
    <article class="produk-kartu">
      <img src="${produk.gambar}" alt="${produk.nama}">

      <div class="produk-info">
        <h3>${produk.nama}</h3>
        <p>${produk.deskripsi}</p>

        <div class="harga-produk">
          ${formatRupiah(produk.harga)}
        </div>

        <button class="tombol-tambah" data-id="${produk.id}">
          <i class="fa-solid fa-plus"></i>
          Tambah ke Keranjang
        </button>
      </div>
    </article>
  `;
}


// ==========================================
// PRODUK PILIHAN DI BERANDA
// ==========================================

function tampilkanProdukPilihan() {
  const tempat = document.getElementById("produkPilihan");

  if (!tempat) return;

  tempat.innerHTML = daftarMenu
    .slice(0, 4)
    .map(produk => buatKartuProduk(produk))
    .join("");
}


// ==========================================
// MENAMPILKAN DAFTAR MENU
// ==========================================

function tampilkanDaftarMenu() {
  const tempat = document.getElementById("daftarProduk");

  if (!tempat) return;

  const kolomCari = document.getElementById("kolomCari");
  const kataKunci = kolomCari
    ? kolomCari.value.toLowerCase()
    : "";

  const hasil = daftarMenu.filter(produk => {
    const cocokKategori =
      kategoriTerpilih === "semua" ||
      produk.kategori === kategoriTerpilih;

    const cocokPencarian =
      produk.nama.toLowerCase().includes(kataKunci) ||
      produk.deskripsi.toLowerCase().includes(kataKunci);

    return cocokKategori && cocokPencarian;
  });

  tempat.innerHTML = hasil
    .map(produk => buatKartuProduk(produk))
    .join("");

  const menuKosong = document.getElementById("menuKosong");

  if (menuKosong) {
    menuKosong.hidden = hasil.length !== 0;
  }
}


// ==========================================
// TAMBAH PRODUK KE KERANJANG
// ==========================================

function tambahKeKeranjang(id) {
  const produk = daftarMenu.find(
    item => item.id === Number(id)
  );

  if (!produk) return;

  const sudahAda = keranjang.find(
    item => item.id === produk.id
  );

  if (sudahAda) {
    sudahAda.jumlah++;
  } else {
    keranjang.push({
      ...produk,
      jumlah: 1
    });
  }

  simpanKeranjang();

  alert(produk.nama + " berhasil ditambahkan ke keranjang!");
}


// ==========================================
// MENAMPILKAN KERANJANG
// FOTO PRODUK TETAP ADA
// ==========================================

function tampilkanKeranjang() {
  const tempat = document.getElementById("isiKeranjang");

  if (!tempat) return;

  if (keranjang.length === 0) {
    tempat.innerHTML = `
      <div class="kosong">
        <i class="fa-solid fa-basket-shopping"></i>
        <p>Keranjang belanjamu masih kosong.</p>
        <a href="menu.html" class="tombol-utama">
          Lihat Daftar Menu
        </a>
      </div>
    `;

    hitungPembayaran();
    return;
  }

  tempat.innerHTML = keranjang.map(produk => `
    <div class="item-keranjang">

      <img src="${produk.gambar}" alt="${produk.nama}">

      <div>
        <h3>${produk.nama}</h3>
        <p>${formatRupiah(produk.harga)}</p>

        <div class="kontrol-jumlah">
          <button onclick="ubahJumlah(${produk.id}, -1)">−</button>
          <span>${produk.jumlah}</span>
          <button onclick="ubahJumlah(${produk.id}, 1)">+</button>
        </div>
      </div>

      <button class="tombol-hapus"
        onclick="hapusProduk(${produk.id})">
        <i class="fa-solid fa-trash"></i>
      </button>

    </div>
  `).join("");

  hitungPembayaran();
}


// ==========================================
// MENGUBAH JUMLAH PRODUK
// ==========================================

function ubahJumlah(id, perubahan) {
  const produk = keranjang.find(
    item => item.id === id
  );

  if (!produk) return;

  produk.jumlah += perubahan;

  if (produk.jumlah <= 0) {
    keranjang = keranjang.filter(
      item => item.id !== id
    );
  }

  simpanKeranjang();
  tampilkanKeranjang();
}


// ==========================================
// MENGHAPUS PRODUK
// ==========================================

function hapusProduk(id) {
  keranjang = keranjang.filter(
    item => item.id !== id
  );

  simpanKeranjang();
  tampilkanKeranjang();
}


// ==========================================
// MENGHITUNG PEMBAYARAN
// ==========================================

function hitungPembayaran() {
  const jumlahHarga = keranjang.reduce(
    (total, produk) =>
      total + produk.harga * produk.jumlah,
    0
  );

  const ongkosKirim = jumlahHarga > 0 ? 10000 : 0;
  const total = jumlahHarga + ongkosKirim;

  const harga = document.getElementById("jumlahHarga");
  const kirim = document.getElementById("ongkosKirim");
  const totalTeks = document.getElementById("totalPembayaran");

  if (harga) {
    harga.textContent = formatRupiah(jumlahHarga);
  }

  if (kirim) {
    kirim.textContent = formatRupiah(ongkosKirim);
  }

  if (totalTeks) {
    totalTeks.textContent = formatRupiah(total);
  }

  const tombol = document.getElementById("tombolPesan");

  if (tombol) {
    tombol.disabled = keranjang.length === 0;
  }
}


// ==========================================
// PROSES PESANAN
// ==========================================

function prosesPesanan(event) {
  event.preventDefault();

  if (keranjang.length === 0) {
    alert("Keranjang masih kosong. Silakan pilih menu terlebih dahulu.");
    return;
  }

  const nama = document.getElementById("namaPemesan").value.trim();
  const telepon = document.getElementById("nomorTelepon").value.trim();
  const alamat = document.getElementById("alamatPemesan").value.trim();
  const pembayaran = document.getElementById("metodePembayaran").value;

  // Validasi nama
  if (nama.length < 3) {
    alert("Nama harus terdiri dari minimal 3 karakter.");
    return;
  }

  // Validasi nomor telepon
  if (!/^08[0-9]{8,11}$/.test(telepon)) {
    alert("Nomor telepon harus diawali 08 dan berisi 10 sampai 13 angka.");
    return;
  }

  // Validasi alamat
  if (alamat.length < 10) {
    alert("Mohon isi alamat pengiriman dengan lengkap.");
    return;
  }

  // Validasi pembayaran
  if (!pembayaran) {
    alert("Silakan pilih metode pembayaran.");
    return;
  }

  // Hitung harga produk
  const jumlahHarga = keranjang.reduce(
    (total, produk) =>
      total + produk.harga * produk.jumlah,
    0
  );

  const ongkosKirim = 10000;

  // Membuat data pesanan
  const pesanan = {
    nomor: "LAV" + Date.now(),
    nama: nama,
    telepon: telepon,
    alamat: alamat,
    pembayaran: pembayaran,

    produk: keranjang.map(produk => ({
      id: produk.id,
      nama: produk.nama,
      harga: produk.harga,
      jumlah: produk.jumlah,
      gambar: produk.gambar
    })),

    jumlahHarga: jumlahHarga,
    ongkosKirim: ongkosKirim,
    total: jumlahHarga + ongkosKirim,
    tanggal: new Date().toLocaleString("id-ID")
  };

  // SIMPAN PESANAN KE RIWAYAT
  let riwayat = ambilData(KUNCI_RIWAYAT);

  riwayat.unshift(pesanan);

  localStorage.setItem(
    KUNCI_RIWAYAT,
    JSON.stringify(riwayat)
  );

  // TAMPILKAN NOTIFIKASI BERHASIL
  const keterangan = document.getElementById("keteranganSukses");

  if (keterangan) {
    keterangan.textContent =
      "Terima kasih, " + nama +
      ". Pesananmu berhasil dicatat dengan total " +
      formatRupiah(pesanan.total) + ".";
  }

  const lapisanSukses = document.getElementById("pesananBerhasil");

  if (lapisanSukses) {
    lapisanSukses.hidden = false;
  }

  // Kosongkan keranjang setelah pesanan tersimpan
  keranjang = [];

  simpanKeranjang();
  tampilkanKeranjang();

  document.getElementById("formPesanan").reset();

  console.log("Pesanan berhasil disimpan:", pesanan);
}


// ==========================================
// MENAMPILKAN RIWAYAT PESANAN
// TANPA FOTO PRODUK
// ==========================================

function tampilkanRiwayat() {
  const tempat = document.getElementById("daftarRiwayat");

  if (!tempat) return;

  const riwayat = ambilData(KUNCI_RIWAYAT);

  // Jika belum ada riwayat
  if (riwayat.length === 0) {
    tempat.innerHTML = `
      <div class="riwayat-kosong">
        <i class="fa-solid fa-receipt"></i>

        <h3>Belum Ada Riwayat Pesanan</h3>

        <p>
          Pesanan yang sudah kamu selesaikan
          akan muncul di sini.
        </p>

        <a href="menu.html" class="tombol-utama">
          Mulai Pesan
        </a>
      </div>
    `;

    return;
  }

  // Tampilkan semua riwayat pesanan
  tempat.innerHTML = riwayat.map(pesanan => `
    <div class="kartu-riwayat">

      <div class="riwayat-header">
        <div>
          <span class="label-riwayat">Nomor Pesanan</span>
          <h3>${pesanan.nomor || "-"}</h3>
        </div>

        <span class="status-riwayat">
          <i class="fa-solid fa-circle-check"></i>
          Berhasil
        </span>
      </div>

      <p class="tanggal-riwayat">
        <i class="fa-regular fa-calendar"></i>
        ${pesanan.tanggal || "-"}
      </p>

      <div class="detail-riwayat">
        <h4>Detail Produk</h4>

        ${(pesanan.produk || []).map(produk => `
          <div class="produk-riwayat">

            <div class="info-produk-riwayat">
              <strong>${produk.nama}</strong>
              <span>
                ${produk.jumlah} x ${formatRupiah(produk.harga)}
              </span>
            </div>

            <strong>
              ${formatRupiah(produk.harga * produk.jumlah)}
            </strong>

          </div>
        `).join("")}

      </div>

      <div class="informasi-riwayat">

        <p>
          Nama Pemesan
          <strong>${pesanan.nama || "-"}</strong>
        </p>

        <p>
          Nomor Telepon
          <strong>${pesanan.telepon || "-"}</strong>
        </p>

        <p>
          Alamat
          <strong>${pesanan.alamat || "-"}</strong>
        </p>

        <p>
          Metode Pembayaran
          <strong>${pesanan.pembayaran || "-"}</strong>
        </p>

      </div>

      <div class="total-riwayat">
        <span>Total Pembayaran</span>
        <strong>${formatRupiah(pesanan.total || 0)}</strong>
      </div>

    </div>
  `).join("");
}


// ==========================================
// FORMULIR KONTAK
// ==========================================

function prosesKontak(event) {
  event.preventDefault();

  const nama = document.getElementById("namaKontak").value.trim();
  const email = document.getElementById("emailKontak").value.trim();
  const pesan = document.getElementById("pesanKontak").value.trim();

  if (nama.length < 3 || pesan.length < 5) {
    alert("Mohon periksa kembali data yang kamu masukkan.");
    return;
  }

  const daftarPesan = ambilData("pesanKontakLavera");

  daftarPesan.push({
    nama: nama,
    email: email,
    pesan: pesan,
    tanggal: new Date().toLocaleString("id-ID")
  });

  localStorage.setItem(
    "pesanKontakLavera",
    JSON.stringify(daftarPesan)
  );

  alert("Terima kasih! Pesanmu berhasil disimpan.");

  document.getElementById("formKontak").reset();
}


// ==========================================
// MENJALANKAN SEMUA FITUR
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

  // Tampilkan data sesuai halaman
  tampilkanProdukPilihan();
  tampilkanDaftarMenu();
  tampilkanKeranjang();
  tampilkanRiwayat();

  // Tombol tambah ke keranjang
  document.addEventListener("click", function (event) {
    const tombol = event.target.closest(".tombol-tambah");

    if (tombol) {
      tambahKeKeranjang(tombol.dataset.id);
    }
  });

  // Filter kategori menu
  document.querySelectorAll(".filter-menu button").forEach(tombol => {

    tombol.addEventListener("click", function () {

      document.querySelectorAll(".filter-menu button").forEach(item => {
        item.classList.remove("filter-aktif");
      });

      this.classList.add("filter-aktif");

      kategoriTerpilih = this.dataset.kategori;

      tampilkanDaftarMenu();
    });

  });

  // Filter kategori dari URL
  const parameter = new URLSearchParams(window.location.search);
  const kategoriAlamat = parameter.get("kategori");

  if (["kue", "penutup", "minuman"].includes(kategoriAlamat)) {

    kategoriTerpilih = kategoriAlamat;

    document.querySelectorAll(".filter-menu button").forEach(tombol => {
      tombol.classList.toggle(
        "filter-aktif",
        tombol.dataset.kategori === kategoriTerpilih
      );
    });

    tampilkanDaftarMenu();
  }

  // Form pesanan
  const formulirPesanan = document.getElementById("formPesanan");

  if (formulirPesanan) {
    formulirPesanan.addEventListener("submit", prosesPesanan);
  }

  // Form kontak
  const formulirKontak = document.getElementById("formKontak");

  if (formulirKontak) {
    formulirKontak.addEventListener("submit", prosesKontak);
  }

});


// ==========================================
// FITUR PENCARIAN MENGGUNAKAN JQUERY
// ==========================================

$(document).ready(function () {

  $("#kolomCari").on("keyup", function () {
    tampilkanDaftarMenu();
  });

});
