
const {
    tambahMahasiswa,
    tampilkanMahasiswa,
    cariMahasiswa,
    hapusMahasiswa
} = require("../src/mahasiswa");

describe("Pengujian Aplikasi Pengelolaan Data Mahasiswa", () => {

    test("1. Berhasil menambahkan data mahasiswa", () => {
        const hasil = tambahMahasiswa(
            "231001",
            "Andi",
            "Informatika",
            5,
            "andi@gmail.com"
        );

        expect(hasil.nama).toBe("Andi");
        expect(hasil.nim).toBe("231001");
    });

    test("2. Berhasil menampilkan data mahasiswa", () => {
        tambahMahasiswa(
            "231002",
            "Budi",
            "Sistem Informasi",
            3,
            "budi@gmail.com"
        );

        const hasil = tampilkanMahasiswa();

        expect(hasil).toContainEqual(
            expect.objectContaining({ nim: "231002" })
        );
    });

    test("3. Berhasil mencari mahasiswa berdasarkan NIM", () => {
        tambahMahasiswa(
            "231003",
            "Citra",
            "Informatika",
            5,
            "citra@gmail.com"
        );

        const hasil = cariMahasiswa("231003");

        expect(hasil.nama).toBe("Citra");
    });

    test("4. Berhasil menghapus data mahasiswa", () => {
        tambahMahasiswa(
            "231004",
            "Dina",
            "Manajemen Informatika",
            4,
            "dina@gmail.com"
        );

        const hasil = hapusMahasiswa("231004");

        expect(hasil).toBe("Data berhasil dihapus!");
        expect(cariMahasiswa("231004")).toBeUndefined();
    });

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
