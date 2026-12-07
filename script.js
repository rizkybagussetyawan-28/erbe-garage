
// DATA BARANG TOKO RIZKY

let barang = [

    { nama: "Throttle Body Uma Racing 32-40 MM set velocity Mx king", harga: "1.768.000 - 2.264.000", gambar:"https://down-id.img.susercontent.com/file/sg-11134201-22120-buh0jtk9fkkv48" },
    { nama: "Velg VND Ring17 Vario 125 / 150 ", harga: "1.967.000-2.100.000", gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUruH1EtBj6ZSymjnhIKF42KQEJcZ5z5m_8STcyGeyjsY0sgScNJHfLwVi&s=10" },
    { nama: "Shock Belakang VND", harga: "1.132.000", gambar: "https://down-id.img.susercontent.com/file/id-11134207-81ztn-mqfugz2v49hnee.webp" },
    { nama: "Mounting Mixrio Garage lengkung v2 ", harga: "424.000", gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2iznPjMsKflwT0VTLT3CyJkkO32bnMhTfKFj4ybZ09w&s=10" },
    { nama: "Disc brake / piringan cakram vario lubang 4 variasi", harga: "192.000", gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzyCpYsJP-fwAegMwTfAsYYx40oGLMH_YBHhOcdXyDKA&s" },

    { nama: "Dasi buta vario 125 carbon ", harga: "75.000", gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk7Nu-4ONuoOxDe_q-35LBPmboOyxJhEkI1CpvvAEGEw&s=10" },
    { nama: "Jok slim thailand style Vario 125", harga: "190.000 - 267.000", gambar: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/6bc001549e80418e96bc56d296f2c423~tplv-aphluv4xwc-white-pad-v1:250:250.jpeg?ect=4g" },
    { nama: "Master rem VND All sepeda motor original ", harga: "424.000", gambar: "https://down-id.img.susercontent.com/file/id-11134207-7ra0g-mbqthpaddjm84b" },
    { nama: "Barang 9", harga: "Harga menyusul", gambar: "" },
    { nama: "Barang 10", harga: "Harga menyusul", gambar: "" },

    { nama: "Barang 11", harga: "Harga menyusul", gambar: "" },
    { nama: "Barang 12", harga: "Harga menyusul", gambar: "" },
    { nama: "Barang 13", harga: "Harga menyusul", gambar: "" },
    { nama: "Barang 14", harga: "Harga menyusul", gambar: "" },
    { nama: "Barang 15", harga: "Harga menyusul", gambar: "" },

    { nama: "Barang 16", harga: "Harga menyusul", gambar: "" },
    { nama: "Barang 17", harga: "Harga menyusul", gambar: "" },
    { nama: "Barang 18", harga: "Harga menyusul", gambar: "" },
    { nama: "Barang 19", harga: "Harga menyusul", gambar: "" },
    { nama: "Barang 20", harga: "Harga menyusul", gambar: "" }

];


// MENGAMBIL TEMPAT DAFTAR BARANG

let daftarBarang = document.getElementById("daftar-barang");


// MENAMPILKAN BARANG

barang.forEach(function(produk, index) {

    let foto;

    if (produk.gambar !== "") {

        foto = `<img src="${produk.gambar}"
        class="foto-produk" alt="${produk.nama}">`;

    } else {

        foto = `<div class="foto-produk">
        Foto menyusul
        </div>`;

    }

    daftarBarang.innerHTML += `

        <div class="card">

            ${foto}

            <h3>${produk.nama}</h3>

            <p class="harga">${produk.harga}</p>

            <button onclick="detailBarang(${index})">
                Lihat Detail
            </button>

        </div>

    `;

});


// FUNGSI DETAIL BARANG

function detailBarang(index) {

    alert(
        "Nama Barang: " + barang[index].nama +
        "\nHarga: " + barang[index].harga
    );

}