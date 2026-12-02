// class abstrak (kerangka)
class Pembayaran {
    constructor(jumlah) {
        if(new.target === Pembayaran) {
            throw new Error("Pembayaran tidak boleh di buat langsung, pakai jenis pembayaran nya");
        }

        this.jumlah = jumlah;
    }

    /**
     * 
     */
    bayar() {
        if(!this.#validasi()) return;
        this.prosesPembayaran();
        this.#catatTransaksi();
    }

    /**
     * 
     */
    #validasi() {
        if(this.jumlah <= 0) {
            console.log("Gagal : jumlah tidak valid");
            return false;
        }
        return true;
    }

    /**
     * 
     */
    #catatTransaksi() {
        console.log(`Transaksi Rp${this.jumlah.toLocaleString("id-ID")} dicatat`);
    }

    // method abstark
    prosesPembayaran() {
        throw new Error("ProsesPembayaran() wajib dibuat class anak");
    }
}

// class anak
class transferBank extends Pembayaran {
    constructor(jumlah, bank) {
        super(jumlah);
        this.bank = bank;
    }

    prosesPembayaran() {
        console.log(`transfer via ${this.bank} diproses`);
    }
}

class EWallet extends Pembayaran {
    constructor(jumlah, aplikasi) {
        super(jumlah);
        this.aplikasi = aplikasi;
    }

    prosesPembayaran() {
        console.log(`Pembayaran VIA ${this.aplikasi} diproses`);
    }
}

class Qris extends Pembayaran {
    constructor(jumlah, Qris) {
        super(jumlah);
        this.Qris = Qris;
    }

    prosesPembayaran() {
        console.log(`Pembayaran VIA Qris ${this.Qris} diproses`)
    }
}
// PEMAKAIAN
const daftarPembayaran = [
    new transferBank(150000, "BCA"),
    new EWallet(50000, "GoPay"),
    new EWallet(0, "OVO"),
    new Qris(75000, "Warung Kopi"),
];

for (const pembayaran of daftarPembayaran) {
    pembayaran.bayar();
    console.log("---");
}