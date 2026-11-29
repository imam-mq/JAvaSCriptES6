const daftarPelanggan = [
    { id: "532110012345", nama: "Imam Mubaraq", daya: 1300, pemakaian: 253 },
    { id: "532110067890", nama: "Desiska Awlia", daya: 900, pemakaian: 80 },
    { id: "532110099999", nama: "Mubaraq Imam", daya: 2200, pemakaian: 1200 },
    { id: "532110055555", nama: "awlia zahwa", daya: 1300, pemakaian: 180 },
];

const idDicari =  process.argv[2];
const pelanggan = daftarPelanggan.find((p) => p.id === idDicari);

if (pelanggan !== undefined) {
    console.log(`Nama       : ${pelanggan.nama}`);
    console.log(`Daya       : ${pelanggan.daya}`);
    console.log(`Pemakaian  : ${pelanggan.pemakaian}`);
} else {
    console.log(`ID Di Cari : ${idDicari} Tidak Ditemukan`);
}

// const pelangganDiCari = daftarPelanggan.find((pelanggan) => pelanggan.id === "532110067890");
// console.log(pelangganDiCari);

// const tidakAda = daftarPelanggan.find((pelanggan) => pelanggan.id === "111");
// console.log(tidakAda);