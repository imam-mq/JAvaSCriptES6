// class induk

class Karyawan {
    constructor(nama, nip, gajiPokok){
        this.nama = nama;
        this.nip = nip;
        this.gajiPokok = gajiPokok;
    }

    absen() {
        console.log(`${this.nama} ${this.nip} Sudah Absen`);
    }

    infoGaji() {
        return `Gaji ${this.nama}: Rp${this.gajiPokok.toLocaleString("id-ID")}`;
    }
}

class Kendaraan {
    constructor(merek, tahun) {
        this.merek = merek;
        this.tahun = tahun;
    }

    info() {
        return `${this.merek}, tahun ${this.tahun}`;
    }
}

// class anak

class Manajer extends Karyawan {
    constructor(nama, nip, gajiPokok, tunjangan) {
        super(nama, nip, gajiPokok);
        this.tunjangan = tunjangan;
    }

    totalGaji() {
        return this.gajiPokok + this.tunjangan;
    }

    rapatTim() {
        console.log(`${this.nama} memimpin rapat tim`);
    }
    
}

class staff extends Karyawan {

}

class Magang extends Karyawan {
    constructor(nama, nip, gajiPokok, asalKampus) {
        super(nama, nip, gajiPokok);
        this.asalKampus = asalKampus;
    }

    laporanMingguan() {
        console.log(`${this.nama} dari ${this.asalKampus} Mengirim Laporan Mingguan`);
    }
}

class Mobil extends Kendaraan {
    constructor(merek, tahun, jumlahPintu) {
        super(merek,tahun);
        this.jumlahPintu = jumlahPintu;
    }

    bukaBagasi() {
        console.log(`Bagasi ${this.merek} dibuka`);
    }
}

class Motor extends Kendaraan {}

const budi = new Manajer("Budi", "M001", 10000000, 3000000);
const sari = new staff("Sari", "S001", 5000000);
const dina = new Magang("Dina", "G001", 2000000, "Universitas Ahmad Dahlan");
const avanza = new Mobil("Toyota Avanza", 2022, 4);
const beat = new Motor("Beat", 2023);

dina.absen();
dina.laporanMingguan();
console.log(dina.infoGaji());

budi.absen();
sari.absen();
console.log(budi.infoGaji());
console.log(sari.infoGaji());
console.log("Tunjangan Budi", budi.tunjangan);
console.log("Tunjangan Sari", sari.tunjangan);
budi.rapatTim();
console.log(`Total gaji Budi: Rp${budi.totalGaji().toLocaleString("id-ID")}`);
console.log(avanza.info());
console.log(beat.info());
avanza.bukaBagasi();
console.log(`Jumlah pintu: ${avanza.jumlahPintu}`);