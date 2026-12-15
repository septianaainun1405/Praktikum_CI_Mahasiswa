const {
    tambahMahasiswa,
    tampilkanMahasiswa,
    cariMahasiswa,           // Mengambil fungsi dari file aplikasi mahasiswa.js
    hapusMahasiswa
} = require("../src/mahasiswa");

// Mengelompokkan seluruh skenario pengujian aplikasi
describe("Pengujian Aplikasi Pengelolaan Data Mahasiswa", () => {

    // Pengujian 1: Memastikan data mahasiswa berhasil ditambahkan
    test("1. Berhasil menambahkan data mahasiswa", () => {
        const hasil = tambahMahasiswa(
            "231001",
            "Andi",
            "Informatika",
            5,
            "andi@gmail.com"
        );

        // Memastikan nama dan NIM sesuai dengan data yang dimasukkan
        expect(hasil.nama).toBe("Andi");
        expect(hasil.nim).toBe("231001");
    });

    // Pengujian 2: Memastikan seluruh data mahasiswa dapat ditampilkan
    test("2. Berhasil menampilkan data mahasiswa", () => {
        tambahMahasiswa(
            "231002",
            "Budi",
            "Sistem Informasi",
            3,
            "budi@gmail.com"
        );

        const hasil = tampilkanMahasiswa();

        // Memastikan data mahasiswa dengan NIM tersebut tersedia
        expect(hasil).toContainEqual(
            expect.objectContaining({ nim: "231002" })
        );
    });

    // Pengujian 3: Memastikan mahasiswa dapat dicari berdasarkan NIM
    test("3. Berhasil mencari mahasiswa berdasarkan NIM", () => {
        tambahMahasiswa(
            "231003",
            "Citra",
            "Informatika",
            5,
            "citra@gmail.com"
        );

        const hasil = cariMahasiswa("231003");

        // Memastikan data mahasiswa yang ditemukan memiliki nama Citra
        expect(hasil.nama).toBe("Citra");
    });

    // Pengujian 4: Memastikan data mahasiswa berhasil dihapus
    test("4. Berhasil menghapus data mahasiswa", () => {
        tambahMahasiswa(
            "231004",
            "Dina",
            "Manajemen Informatika",
            4,
            "dina@gmail.com"
        );

        const hasil = hapusMahasiswa("231004");

        // Memastikan proses penghapusan berhasil
        expect(hasil).toBe("Data berhasil dihapus!");

        // Memastikan data yang dihapus sudah tidak ditemukan
        expect(cariMahasiswa("231004")).toBeUndefined();
    });

    // Pengujian 5: Memastikan sistem menolak data yang belum lengkap
    test("5. Gagal menambahkan data jika ada yang kosong", () => {
        expect(() => {
            tambahMahasiswa(
                "",
                "Eka",
                "Informatika",
                3,
                "eka@gmail.com"
            );
        }).toThrow("Semua data harus diisi!");
    });

    // Pengujian 6: Memastikan sistem menolak format email yang tidak valid
    test("6. Menolak email dengan format tidak valid", () => {
        expect(() => {
            tambahMahasiswa(
                "231006",
                "Fani",
                "Informatika",
                3,
                "email-salah"
            );
        }).toThrow("Format email tidak valid!");
    });

    // Pengujian 7: Memastikan sistem menolak NIM yang sudah terdaftar
    test("7. Menolak NIM yang sudah terdaftar", () => {
        tambahMahasiswa(
            "231007",
            "Gina",
            "Informatika",
            5,
            "gina@gmail.com"
        );

        expect(() => {
            tambahMahasiswa(
                "231007",
                "Gina Baru",
                "Informatika",
                5,
                "ginabaru@gmail.com"
            );
        }).toThrow("NIM sudah terdaftar!");
    });

});
