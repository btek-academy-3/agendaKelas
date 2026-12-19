let search = document.getElementById("search");
let hari = document.getElementById("selectHari");
let pel = document.getElementById("selectPelajaran");
let agen = document.getElementById("agenda");
let daftarMapel;
let mapel;
let sudahAda;
let daftarHari;
let selectHari;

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

pelajaranPilihan();
hariPilihan();