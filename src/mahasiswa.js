// Menyimpan seluruh data mahasiswa dalam array
const mahasiswa = [];

// Fungsi untuk menambahkan data mahasiswa
function tambahMahasiswa(nim, nama, prodi, semester, email) {

    // Memeriksa apakah semua data sudah diisi
    if (!nim || !nama || !prodi || !semester || !email) {
        throw new Error("Semua data harus diisi!");
    }

    // Memeriksa apakah format email sudah valid
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error("Format email tidak valid!");
    }

    // Memeriksa apakah NIM sudah terdaftar
    const sudahAda = mahasiswa.find(m => m.nim === nim);

    if (sudahAda) {
        throw new Error("NIM sudah terdaftar!");
    }

    // Membuat objek data mahasiswa baru
    const dataBaru = {
        nim,
        nama,
        prodi,
        semester,
        email
    };

    // Menyimpan data mahasiswa ke dalam array
    mahasiswa.push(dataBaru);

    // Mengembalikan data mahasiswa yang berhasil ditambahkan
    return dataBaru;
}

// Fungsi untuk menampilkan seluruh data mahasiswa
function tampilkanMahasiswa() {
    return mahasiswa;
}

// Fungsi untuk mencari mahasiswa berdasarkan NIM
function cariMahasiswa(nim) {
    return mahasiswa.find(m => m.nim === nim);
}

// Fungsi untuk menghapus data mahasiswa berdasarkan NIM
function hapusMahasiswa(nim) {

    // Mencari posisi data mahasiswa dalam array
    const index = mahasiswa.findIndex(m => m.nim === nim);

    // Memeriksa apakah data mahasiswa ditemukan
    if (index === -1) {
        throw new Error("Mahasiswa tidak ditemukan!");
    }

    // Menghapus data mahasiswa dari array
    mahasiswa.splice(index, 1);

    // Mengembalikan pesan bahwa data berhasil dihapus
    return "Data berhasil dihapus!";
}

// Mengekspor fungsi agar dapat digunakan pada file pengujian
module.exports = {
    tambahMahasiswa,
    tampilkanMahasiswa,
    cariMahasiswa,
    hapusMahasiswa
};
