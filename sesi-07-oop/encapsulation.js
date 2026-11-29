class Rekening {
    #saldo;

    constructor(nama, saldoAwal) {
        this.nama = nama;
        this.#saldo = saldoAwal;
    }

    setor(jumlah) {
        if (jumlah <= 0 ) {
            console.log("GAgal : Jumlah setor harus melebihi 0");
            return;
        }
        this.#saldo += jumlah;
        console.log(`setor Rp${jumlah.toLocaleString("id-ID")} Berhasil`);
    }

    tarik(jumlah) {
        if(jumlah > this.#saldo) {
            console.log("Gagal: saldo tidak cukup");
            return;
        }
        this.#saldo -= jumlah;
        console.log(`Tarik Rp${jumlah.toLocaleString("id-ID")} Berhasil`);
    }

    lihatSaldo() {
        return this.#saldo;
    }
}


const rek = new Rekening("Imam", 100000);

rek.setor(50000);
rek.tarik(500000);
rek.tarik(30000);
rek.setor(-1000);
rek.saldo = 999999999;

console.log("coba A :", rek.lihatSaldo());
console.log(`Saldo Akhir : Rp${rek.lihatSaldo().toLocaleString("id-ID")}`);