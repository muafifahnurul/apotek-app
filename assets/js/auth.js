// =====================================
// INIT SYSTEM
// =====================================

(function initSystem() {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // ADMIN DEFAULT
    if (!users.some(u => u.role === "admin")) {

        users.push({
            nama: "Admin Densut",
            email: "admin@densut.com",
            password: "123",
            role: "admin"
        });

    }

    // KASIR DEFAULT
    if (!users.some(u => u.role === "kasir")) {

        users.push({
            nama: "Kasir Densut",
            email: "kasir@densut.com",
            password: "123",
            role: "kasir"
        });

    }

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

})();


// =====================================
// REGISTER USER
// =====================================

function register() {

    let email =
        document.getElementById("email").value.trim();

    let password =
        document.getElementById("password").value.trim();

    if (!email || !password) {

        alert("Isi semua data!");
        return;

    }

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    let userExists =
        users.find(u => u.email === email);

    if (userExists) {

        alert("Email sudah terdaftar!");
        return;

    }

    users.push({

        nama: "User",
        email: email,
        password: password,
        role: "user"

    });

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Registrasi berhasil!");

    window.location.href =
        "login.html";

}


// =====================================
// LOGIN
// =====================================

// =====================================
// LOGIN (Verifikasi & Redirect)
// =====================================
function login() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Email atau Password salah!");
        return;
    }

    localStorage.setItem("loginUser", JSON.stringify(user));
    alert("Login berhasil! Selamat datang, " + user.nama);

    // LOGIKA PENGARAHAN BERDASARKAN ROLE
    // Pastikan struktur folder kamu sesuai dengan ini:
    if (user.role === "admin") {
        window.location.href = "admin/dashboard.html"; 
    } 
    else if (user.role === "kasir") {
        // Pastikan file 'dashboard-kasir.html' berada di dalam folder 'kasir'
        window.location.href = "kasir/dashboard-kasir.html"; 
    } 
    else {
        window.location.href = "user/dashboard.html";
    }
}

// =====================================
// CEK LOGIN
// =====================================

function cekLogin() {
    let user =
        localStorage.getItem("loginUser");

    if (!user) {
        window.location.href =
            "../login.html";
    }
}

// =====================================
// GET USER LOGIN
// =====================================

function getUserLogin() {
    return JSON.parse(
        localStorage.getItem("loginUser")
    );
}

// =====================================
// LOGOUT
// =====================================
function logout() {
    let konfirmasi = confirm(
        "Apakah Anda yakin ingin logout?"
    );

    if (konfirmasi) {
        localStorage.removeItem(
            "loginUser"
        );
        alert("Logout berhasil!");
        window.location.href =
            "../login.html";
    }
}

// =====================================
// FITUR KASIR
// =====================================

function prosesTransaksi() {
    alert("Transaksi berhasil diproses!");
}

function pembayaranBerhasil() {
    alert("Pembayaran berhasil!");
}

function cetakStruk() {
    alert("Struk berhasil dicetak!");
    window.print();
}

function updateStatus(status) {

    alert(
        "Status pesanan diubah menjadi: " +
        status
    );
}

function riwayatTransaksi() {
    alert(
        "Menampilkan riwayat transaksi"
    );
}