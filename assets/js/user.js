// ================= RIWAYAT =================
function tampilRiwayat() {
  let data = JSON.parse(localStorage.getItem("riwayat")) || [];
  let container = document.getElementById("riwayat");

  if (!container) return;

  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = "<p>Belum ada transaksi</p>";
    return;
  }

  data.forEach(item => {
    container.innerHTML += `
      <div class="card">
        <h3>${item.nama}</h3>
        <p>Rp ${item.harga}</p>
      </div>
    `;
  });
}

// ================= UPLOAD RESEP =================
function uploadResep() {
  let file = document.getElementById("fileResep").files[0];

  if (!file) {
    alert("Pilih file dulu!");
    return;
  }

  let reader = new FileReader();

  reader.onload = function(e) {
    let data = JSON.parse(localStorage.getItem("resep")) || [];

    data.push(e.target.result);

    localStorage.setItem("resep", JSON.stringify(data));

    document.getElementById("preview").innerHTML =
      `<img src="${e.target.result}" width="200">`;

    alert("Resep berhasil diupload!");
  };

  reader.readAsDataURL(file);
}

// ================= DETAIL OBAT =================
function beliSekarang() {
  let obat = JSON.parse(localStorage.getItem("detailObat"));

  let keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];

  keranjang.push(obat);

  localStorage.setItem("keranjang", JSON.stringify(keranjang));

  window.location.href = "keranjang.html";
}