// Fungsi untuk memproses pemilihan produk dari halaman katalog.html menuju bayar.html
function pilihProduk(namaProduk, harga) {
    // Menyimpan data produk terpilih ke dalam browser local storage
    localStorage.setItem('produkTerpilih', namaProduk);
    
    // Alihkan langsung ke halaman pembayaran
    window.location.href = 'bayar.html';
}

// Event listener yang dijalankan ketika halaman selesai di-load
document.addEventListener('DOMContentLoaded', function () {
    
    // 1. Cek apakah ini halaman pembayaran dan otomatis isikan input produk
    const inputProduk = document.getElementById('produk');
    if (inputProduk) {
        const produkSaved = localStorage.getItem('produkTerpilih');
        if (produksaved) {
            inputProduk.value = produkSaved;
        }
    }

    // 2. Handler untuk submit form pembayaran
    const formBayar = document.getElementById('formBayar');
    if (formBayar) {
        formBayar.addEventListener('submit', function (e) {
            e.preventDefault();
            const nama = document.getElementById('nama').value;
            const produk = document.getElementById('produk').value;
            const metode = document.getElementById('metode').value;

            if(!produk) {
                alert('Silakan pilih produk terlebih dahulu dari halaman katalog!');
                return;
            }

            alert(`Terima kasih ${nama}!\nPesanan untuk "${produk}" menggunakan "${metode}" berhasil diproses.`);
            localStorage.removeItem('produkTerpilih'); // Bersihkan session belanja
            window.location.href = 'index.html';
        });
    }

    // 3. Handler untuk submit form kontak
    const formKontak = document.getElementById('formKontak');
    if (formKontak) {
        formKontak.addEventListener('submit', function (e) {
            e.preventDefault();
            const nama = document.getElementById('kontakNama').value;
            alert(`Halo ${nama}, pesan Anda telah terkirim! Tim UMKM kami akan segera menghubungi Anda.`);
            formKontak.reset();
        });
    }
});