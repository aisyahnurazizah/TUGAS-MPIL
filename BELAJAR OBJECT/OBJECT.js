console.log("File dijalankan");

let siswa = {
  nama: "Aisyah",
  umur: 16,
  perkenalan: function() {
    console.log(`Halo, saya ${this.nama}, umur saya ${this.umur} tahun`);
  }
};

siswa.perkenalan();
