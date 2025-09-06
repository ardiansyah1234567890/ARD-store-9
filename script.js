let cart = [];

// Admin login
function adminLogin() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;
  if (u === "admin" && p === "1234") {
    document.getElementById("login-box").style.display = "none";
    document.getElementById("admin-panel").style.display = "block";
  } else {
    document.getElementById("login-error").innerText = "Username atau password salah!";
  }
}

// Tambah akun
function addAccount() {
  alert("Fitur tambah akun masih dummy. Simpan ke JSON/Github API agar permanen.");
}

// Reset filter
function resetFilter() {
  document.querySelectorAll(".filters input").forEach(i => i.value = "");
  document.getElementById("rankFilter").value = "";
  document.getElementById("sort").value = "newest";
}

// Keranjang
function addToCart(title, price) {
  cart.push({title, price});
  renderCart();
}

function renderCart() {
  const div = document.getElementById("cart-items");
  div.innerHTML = "";
  if (cart.length === 0) {
    div.innerHTML = "<p>Keranjang kosong</p>";
  } else {
    cart.forEach((c, i) => {
      div.innerHTML += `<p>${c.title} - Rp ${c.price.toLocaleString()} 
      <button onclick="removeCart(${i})">Hapus</button></p>`;
    });
  }
  document.getElementById("cart-count").innerText = cart.length;
}

function removeCart(i) {
  cart.splice(i, 1);
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

function checkout() {
  if (cart.length === 0) return alert("Keranjang kosong");
  let pesan = cart.map(c => `${c.title} - Rp ${c.price}`).join(", ");
  let url = "https://wa.me/6281578960657?text=" + encodeURIComponent("Saya mau beli: " + pesan + " | " + window.location.origin);
  window.open(url, "_blank");
}
