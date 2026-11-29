class Barang {
    #stok

    constructor(nama, jumlahStok) {
        this.nama = nama;
        this.#stok = jumlahStok;
    }

    tambahStok(jumlah) {
        if (jumlah <= 0) {
            console.log("Gagal : Jumlah Harus Lebih Dari 0");
            return;
        }
        this.#stok += jumlah;
        console.log(`Tambah Stok ${jumlah.toLocaleString("id-ID")} BErhasil`)
    }

    jual(jumlah) {
        if (jumlah > this.#stok) {
            console.log("GAgal : jumlah tidak cukup");
            return;
        }
        this.#stok -= jumlah;
        console.log(`Jual ${jumlah.toLocaleString("id-ID")} Berhasil`);
    }

    lihatStok() {
        return this.#stok;
    }

}

const kopi = new Barang("Kopi Susu", 10);
kopi.jual(3);
kopi.jual(20);
kopi.tambahStok(5);
kopi.tambahStok(0);
console.log(`Stok : ${kopi.nama}: ${kopi.lihatStok()}`);
