
const tentukanTarif = (daya) => {
    switch (daya) {
        case 900:
            return 1352;
        case 1300:
        case 2200:
            return 1444.70;
        case 3500:
        case 5500:
            return 1699.53;
        default:
            return 0;
    }
};

const daftarPelanggan = [
    { id: "532110012345", nama: "Imam Mubaraq", daya: 1300, pemakaian: 253 },
    { id: "532110067890", nama: "Desiska Awlia", daya: 900, pemakaian: 80 },
    { id: "532110099999", nama: "Mubaraq Imam", daya: 2200, pemakaian: 1200 },
    { id: "532110055555", nama: "awlia zahwa", daya: 1300, pemakaian: 180 },
];

let totalPemakaian = 0;
for (const pelanggan of daftarPelanggan) {
    totalPemakaian += pelanggan.pemakaian;
};

console.log("For...Of :", totalPemakaian);

const totalTagihan = daftarPelanggan.reduce((total, pelanggan) => total + Math.round(pelanggan.pemakaian * tentukanTarif(pelanggan.daya)), 0);
console.log(`Total Tagihan  : Rp${totalTagihan.toLocaleString("id-ID")}`);

// reduce pada ES 6
const totalPemakaian2 = daftarPelanggan.reduce((total, pelanggan) => total + pelanggan.pemakaian, 0);
console.log("Reduce :", totalPemakaian2);