class Pelanggan {
    constructor(id, nama, daya, pemakaian) {
        this.id = id;
        this.nama = nama;
        this.daya = daya;
        this.pemakaian = pemakaian;
    }

    tentukanTarif() {
        switch (this.daya) {
            case 900:
                return 1352;
            case 1300:
            case 2200:
                return 1444.70;
            default:
                return 0;
        }
    }

    hitungTAgihan() {
        return Math.round(this.pemakaian * this.tentukanTarif());
    }

    kategori() {
        return this.pemakaian > 200 ? "Boros" : "Hemat";
    }
}

const imam = new Pelanggan("532110012345", "Imam Mubaraq", 1300, 253);
const desiska = new Pelanggan("532110067890", "Desiska Awlia", 900, 80);
const mubaraq = new Pelanggan("532110067890", "Mubaraq Imam", 2200, 1200);

console.log(imam);
console.log(`${imam.nama} : Rp${imam.hitungTAgihan().toLocaleString("id-ID")}`);
console.log(`${desiska.nama} : Rp${desiska.hitungTAgihan().toLocaleString("id-ID")}`);
console.log(`${mubaraq.nama} : Rp${mubaraq.hitungTAgihan().toLocaleString("id-ID")}`);

console.log(`${imam.nama}    : ${imam.kategori()}`);
console.log(`${desiska.nama} : ${desiska.kategori()}`);
console.log(`${mubaraq.nama} : ${mubaraq.kategori()}`);