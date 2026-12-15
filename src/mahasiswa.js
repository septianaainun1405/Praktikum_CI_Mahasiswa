
const mahasiswa = [];

function tambahMahasiswa(nim, nama, prodi, semester, email) {
    if (!nim || !nama || !prodi || !semester || !email) {
        throw new Error("Semua data harus diisi!");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error("Format email tidak valid!");
    }

    const sudahAda = mahasiswa.find(m => m.nim === nim);

    if (sudahAda) {
        throw new Error("NIM sudah terdaftar!");
    }

    const dataBaru = {
        nim,
        nama,
        prodi,
        semester,
        email
    };

    mahasiswa.push(dataBaru);
    return dataBaru;
}

function tampilkanMahasiswa() {
    return mahasiswa;
}

function cariMahasiswa(nim) {
    return mahasiswa.find(m => m.nim === nim);
}

function hapusMahasiswa(nim) {
    const index = mahasiswa.findIndex(m => m.nim === nim);

    if (index === -1) {
        throw new Error("Mahasiswa tidak ditemukan!");
    }

    mahasiswa.splice(index, 1);
    return "Data berhasil dihapus!";
}

module.exports = {
    tambahMahasiswa,
    tampilkanMahasiswa,
    cariMahasiswa,
    hapusMahasiswa
};