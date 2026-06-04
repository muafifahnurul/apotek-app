// ================= REGISTER =================
function register() {
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let role = document.getElementById("role").value;

  if (!email || !password) {
    alert("Isi semua data!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let sudahAda = users.find(u => u.email === email);
  if (sudahAda) {
    alert("Email sudah terdaftar!");
    return;
  }

  users.push({ email, password, role });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registrasi berhasil!");
  window.location.href = "login.html";
}

// ================= LOGIN =================
function login() {
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Email atau password salah!");
    return;
  }

  localStorage.setItem("userLogin", JSON.stringify(user));

  alert("Login berhasil!");

  if (user.role === "admin") {
    window.location.href = "admin/index.html";
  } else {
    window.location.href = "index.html";
  }
}

// ================= CEK LOGIN =================
function cekLogin() {
  let user = localStorage.getItem("userLogin");
  if (!user) {
    window.location.href = "login.html";
  }
}

// ================= RATING =================
let ratingDipilih = 0;

function setRating(bintang) {
  ratingDipilih = bintang;

  let stars = document.querySelectorAll(".star");

  stars.forEach((star, index) => {
    if (index < bintang) {
      star.classList.add("active");
    } else {
      star.classList.remove("active");
    }
  });

  document.getElementById("ratingText").innerText =
    "Rating: " + bintang + " / 5 ⭐";
}

// ================= FEEDBACK =================
function kirimFeedback() {
  let komentar = document.getElementById("komen").value.trim();

  if (ratingDipilih === 0) {
    alert("Pilih rating dulu!");
    return;
  }

  if (komentar === "") {
    alert("Isi komentar dulu!");
    return;
  }

  let data = JSON.parse(localStorage.getItem("feedback")) || [];

  data.push({
    rating: ratingDipilih,
    komentar: komentar
  });

  localStorage.setItem("feedback", JSON.stringify(data));

  alert("Terima kasih atas feedback!");

  // reset
  document.getElementById("komen").value = "";
  ratingDipilih = 0;

  document.querySelectorAll(".star").forEach(s => s.classList.remove("active"));
  document.getElementById("ratingText").innerText = "Pilih rating dulu ya 😊";
}

// Contoh potongan kode di script.js saat looping data obat
function tampilkanKatalogObat() {
    let listObat = document.getElementById("list-obat");
    let dataObat = [
        { id: 1, nama: "Amoxicillin 500mg", harga: 12000, stok: 48, foto: "amox.jpg", kategori: "Resep" },
        { id: 2, nama: "Betadine Antiseptic", harga: 35000, stok: 12, foto: "betadine.jpeg", kategori: "" }
    ];

    listObat.innerHTML = dataObat.map(obat => `
        <div class="obat-card" onclick="keDetail(${obat.id})">
            ${obat.kategori ? `<span class="badge-resep">${obat.kategori}</span>` : ''}
            <div class="img-wrapper">
                <img src="../assets/images/${obat.foto}" alt="${obat.nama}">
            </div>
            <div class="obat-info">
                <h3>${obat.nama}</h3>
                <div class="obat-footer">
                    <span class="harga">Rp ${obat.harga.toLocaleString()}</span>
                    <span class="stok">${obat.stok}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Fungsi untuk pindah halaman
function keDetail(id) {
    window.location.href = `detail-obat.html?id=${id}`;
}

// ================= KERANJANG =================
function tampilkanKeranjang() {
    const cartList = document.getElementById('cart-list');
    const summarySection = document.getElementById('cart-summary');
    
    // Mengambil data keranjang dari localStorage
    let keranjang = JSON.parse(localStorage.getItem('keranjang')) || [];

    // Jika Keranjang Kosong
    if (keranjang.length === 0) {
        summarySection.style.display = 'none'; // Sembunyikan ringkasan
        cartList.innerHTML = `
            <div class="empty-cart">
                <div class="empty-icon">🛒</div>
                <h2>Keranjangmu masih kosong</h2>
                <p>Belum ada obat yang ditambahkan. Yuk, cari kebutuhan kesehatanmu sekarang!</p>
                <a href="obat.html" class="btn-primary-outline">Mulai Belanja</a>
            </div>
        `;
        return;
    }

    // Jika Keranjang Ada Isinya
    summarySection.style.display = 'block'; // Tampilkan ringkasan
    cartList.innerHTML = ''; // Bersihkan loading/konten lama
    
    keranjang.forEach((item, index) => {
        cartList.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-img">
                    <img src="../assets/images/${item.gambar}" alt="${item.nama}">
                </div>
                <div class="cart-item-details">
                    <h3>${item.nama}</h3>
                    <p class="unit-price">Rp ${item.harga.toLocaleString()}</p>
                </div>
                <div class="cart-item-qty">
                    <button onclick="ubahQty(${index}, -1)">-</button>
                    <span>${item.jumlah}</span>
                    <button onclick="ubahQty(${index}, 1)">+</button>
                </div>
                <div class="cart-item-subtotal">
                    <p>Rp ${(item.harga * item.jumlah).toLocaleString()}</p>
                </div>
                <button class="btn-remove" onclick="hapusItem(${index})">🗑️</button>
            </div>
        `;
    });
}

// Data Keranjang (Simulasi dari LocalStorage)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function tampilkanKeranjang() {
    const cartList = document.getElementById('cart-list');
    const emptyState = document.getElementById('empty-state');
    const cartContent = document.getElementById('cart-content');
    const paymentSection = document.getElementById('payment-section');

    if (cart.length === 0) {
        emptyState.style.display = 'block';
        cartContent.style.display = 'none';
        paymentSection.style.display = 'none';
        updateTotalUI();
        return;
    }

    emptyState.style.display = 'none';
    cartContent.style.display = 'block';
    paymentSection.style.display = 'block';

    cartList.innerHTML = '';
    cart.forEach((item, index) => {
        cartList.innerHTML += `
            <div class="cart-product-card">
                <div class="card-left">
                    <input type="checkbox" class="product-checkbox" onchange="updateTotalUI()" data-index="${index}">
                    <div class="product-img">
                        <img src="${item.gambar}" alt="${item.nama}">
                    </div>
                </div>
                <div class="card-right">
                    <h3 class="product-name">${item.nama}</h3>
                    <p class="product-variant">Varian: ${item.ukuran || 'Default'}</p>
                    <div class="price-qty-row">
                        <span class="product-price">Rp ${item.harga.toLocaleString('id-ID')}</span>
                        <div class="qty-control">
                            <button onclick="ubahQty(${index}, -1)">-</button>
                            <input type="text" value="${item.qty}" readonly>
                            <button onclick="ubahQty(${index}, 1)">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    updateTotalUI();
}

function ubahQty(index, delta) {
    if (cart[index].qty + delta > 0) {
        cart[index].qty += delta;
        localStorage.setItem('cart', JSON.stringify(cart));
        tampilkanKeranjang();
    }
}

function updateTotalUI() {
    const checkboxes = document.querySelectorAll('.product-checkbox');
    let totalHarga = 0;
    let totalBarang = 0;

    checkboxes.forEach((cb) => {
        if (cb.checked) {
            const index = cb.getAttribute('data-index');
            totalHarga += cart[index].harga * cart[index].qty;
            totalBarang += cart[index].qty;
        }
    });

    document.querySelector('.total-amount').innerText = `Rp ${totalHarga.toLocaleString('id-ID')}`;
    document.querySelector('.btn-checkout-final').innerText = `Checkout (${totalBarang})`;
    document.getElementById('cart-count-title').innerText = `(${cart.length})`;
}

function toggleSelectAll(source) {
    const checkboxes = document.querySelectorAll('.product-checkbox');
    checkboxes.forEach(cb => cb.checked = source.checked);
    updateTotalUI();
}