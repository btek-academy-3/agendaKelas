let search = document.getElementById("search");
let hari = document.getElementById("filter-hari");
let pel = document.getElementById("filter-kategori");
let agen = document.getElementById("agenda");
let daftarMapel;
let mapel;
let sudahAda;
let daftarHari;
let selectHari;
let kataCari;
let hariDipilih;
let mapelDipilih;
let jumlahCocok;
let dataAgenda;
let haridataAgenda;
let pelajarandataAgenda;
let jamdataAgenda;
let hariCocok;
let mapelCocok;
let cariCocok;

function pelajaranPilihan() {
    daftarMapel = [];

    for(let i = 0; i < data.length; i++) {
    mapel = data[i].pelajaran.toLowerCase();
    sudahAda = false;

        for(let j = 0; j < daftarMapel.length; j++) {
            if(daftarMapel[j] === mapel) {
                sudahAda = true;
        }
    }

    if(sudahAda === false){
        daftarMapel.push(mapel);
        pel.innerHTML += '<option value="' + mapel + '">' + mapel + '</option>';
        }
    }
}

function hariPilihan (){
    daftarHari = [];

    for(let i = 0; i < data.length; i++){
        selectHari = data[i].hari.toLowerCase();
        sudahAda = false;

        for(let j = 0; j < daftarHari.length; j++){
            if(daftarHari[j] === selectHari){
                sudahAda = true;
            }
        }

        if(sudahAda === false){
            daftarHari.push(selectHari);
            hari.innerHTML += '<option value="' + selectHari + '">' + selectHari + '</option>';
        }
    }
}

function menampilkanData() {
    kataCari = search.value.toLowerCase();
    hariDipilih = hari.value.toLowerCase();
    mapelDipilih = pel.value.toLowerCase();
    jumlahCocok = 0;

    agen.innerHTML = "";

    for (let i = 0; i < data.length; i++) {
        dataAgenda = data[i];
        haridataAgenda = dataAgenda.hari.toLowerCase();
        pelajarandataAgenda = dataAgenda.pelajaran.toLowerCase();
        jamdataAgenda = dataAgenda.jam.toLowerCase();

        hariCocok = (hariDipilih === "semua") || (haridataAgenda === hariDipilih);
        mapelCocok = (mapelDipilih === "semua") || (pelajarandataAgenda === mapelDipilih);
        cariCocok = (kataCari === "") || haridataAgenda.includes(kataCari) || pelajarandataAgenda.includes(kataCari);

    if (hariCocok && mapelCocok && cariCocok) {
        agen.innerHTML +=
            "<tr>" +
                "<td>" + dataAgenda.hari + "</td>" +
                "<td>" + dataAgenda.pelajaran + "</td>" +
                "<td>" + dataAgenda.jam + "</td>" +
            "</tr>";
        jumlahCocok++;
    }
}

    if (jumlahCocok === 0) {
        agen.innerHTML = '<tr><td colspan="3">Tidak ada jadwal yang cocok</td></tr>';
    }
}


pelajaranPilihan();
hariPilihan();
menampilkanData();

search.addEventListener("input", menampilkanData);
hari.addEventListener("change", menampilkanData);
pel.addEventListener("change", menampilkanData);