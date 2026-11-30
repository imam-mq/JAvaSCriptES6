class Barang {

    // field private
    #stok

    // mengisi data awal
    constructor(nama, jumlahStok) {
        this.nama = nama;
        this.#stok = jumlahStok;
    }

    // method tambah stok

    tambahStok(jumlah) {
        if (jumlah <= 0) {
            console.log("Gagal : Jumlah Harus Lebih Dari 0");
            return;
        }
        this.#stok += jumlah;
        console.log(`Tambah Stok ${jumlah.toLocaleString("id-ID")} BErhasil`)
    }

    // method jual

    jual(jumlah) {
        if (jumlah > this.#stok) {
            console.log("GAgal : jumlah tidak cukup");
            return;
        }
        this.#stok -= jumlah;
        console.log(`Jual ${jumlah.toLocaleString("id-ID")} Berhasil`);
    }

    // metjod liat stok

    lihatStok() {
        return this.#stok;
    }

}

// object dari class new 

const kopi = new Barang("Kopi Susu", 10);

// panggil method
kopi.jual(3);
kopi.jual(20);
kopi.tambahStok(5);
kopi.tambahStok(0);

// cetak
console.log(`Stok : ${kopi.nama}: ${kopi.lihatStok()}`);
