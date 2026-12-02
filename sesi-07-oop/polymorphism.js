// induk
class Karyawan {
    constructor(nama, gajiPokok) {
        this.nama = nama;
        this.gajiPokok = gajiPokok;
    }

    hitungGaji() {
        return this.gajiPokok;
    }
}

// anak

class Manajer extends Karyawan {
    constructor(nama, gajiPokok, tunjangan) {
        super(nama, gajiPokok);
        this.tunjangan = tunjangan;
    }

    hitungGaji() {
        return this.gajiPokok + this.tunjangan;
    }
}

class Staff extends Karyawan {

}

class Magang extends Karyawan {
    hitungGaji() {
        return 1500000;
    }
}

class Direktur extends Karyawan {
    constructor(nama, gajiPokok, bonusTahunan) {
        super(nama, gajiPokok);
        this.bonusTahunan = bonusTahunan;
    }

    hitungGaji() {
        return this.gajiPokok + (this.bonusTahunan / 12);
    }
}

// semua karyawan dalam satu array
const dataKaryawan = [
    new Manajer("Budi", 10000000, 3000000),
    new Staff("Sari", 5000000),
    new Magang("Dina", 2000000),
    new Direktur("Andi", 20000000, 60000000), 
];

for (const Karyawan of dataKaryawan) {
    console.log(`${Karyawan.nama} : Rp${Karyawan.hitungGaji().toLocaleString("id-ID")}`);
}

const totalGaji = dataKaryawan.reduce((total, Karyawan) => total + Karyawan.hitungGaji(), 0);
console.log(`Total Gaji : Rp${totalGaji.toLocaleString("id-ID")}`);

