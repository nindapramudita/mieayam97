// Penambahan dan pengurangan jumlah
document.querySelectorAll(".plus").forEach(btn => {
  btn.addEventListener("click", () => {
    const jumlahSpan = btn.parentElement.querySelector(".jumlah");
    let jumlah = parseInt(jumlahSpan.textContent);
    jumlahSpan.textContent = jumlah + 1;
    console.log("Jumlah ditambah:", jumlah + 1);
  });
});

document.querySelectorAll(".minus").forEach(btn => {
  btn.addEventListener("click", () => {
    const jumlahSpan = btn.parentElement.querySelector(".jumlah");
    let jumlah = parseInt(jumlahSpan.textContent);
    if (jumlah > 0) {
      jumlahSpan.textContent = jumlah - 1;
      console.log("Jumlah dikurangi:", jumlah - 1);
    }
  });
});

// Elemen penting
const tombolTambah = document.querySelectorAll(".btn-tambah");
const listStruk = document.getElementById("list-struk");
const totalBayar = document.getElementById("total-bayar");
const totalKategori = document.getElementById("total-kategori");
let pesanan = [];

// Tombol Tambahkan
tombolTambah.forEach(btn => {
  btn.addEventListener("click", function () {
    const parent = btn.closest(".slider-item");
    const nama = parent.dataset.nama;
    const harga = parseInt(parent.dataset.harga);
    const jumlah = parseInt(parent.querySelector(".jumlah").textContent);

    console.log(`Tambah pesanan: ${nama}, harga: ${harga}, jumlah: ${jumlah}`);

    if (jumlah < 1) {
      console.log("Jumlah masih 0, tidak ditambahkan.");
      return;
    }

    const existing = pesanan.find(p => p.nama === nama);
    if (existing) {
      existing.jumlah += jumlah;
      console.log(`Update pesanan: ${nama} total sekarang ${existing.jumlah}`);
    } else {
      pesanan.push({ nama, harga, jumlah });
      console.log(`Pesanan baru ditambahkan: ${nama}`);
    }

    // Reset jumlah tampilan
    parent.querySelector(".jumlah").textContent = "0";

    tampilkanStruk();
  });
});

// Tampilkan Struk
function tampilkanStruk() {
  listStruk.innerHTML = "";
  let total = 0;

  pesanan.forEach((item, index) => {
    const subtotal = item.harga * item.jumlah;
    total += subtotal;

    const li = document.createElement("li");
    li.innerHTML = `${item.nama} x${item.jumlah} - Rp ${subtotal.toLocaleString("id-ID")} 
      <span class="hapus-pesanan" data-index="${index}" style="color:red; cursor:pointer;">[Hapus]</span>`;
    listStruk.appendChild(li);
  });

  totalBayar.textContent = `Total Bayar: Rp ${total.toLocaleString("id-ID")}`;
  if (totalKategori) {
    totalKategori.textContent = `Total: Rp ${total.toLocaleString("id-ID")}`;
  }

  console.log(`Total pembayaran diperbarui: Rp ${total.toLocaleString("id-ID")}`);

  document.querySelectorAll(".hapus-pesanan").forEach(el => {
    el.addEventListener("click", function () {
      const idx = parseInt(el.dataset.index);
      console.log(`Hapus pesanan index: ${idx} (${pesanan[idx].nama})`);
      pesanan.splice(idx, 1);
      tampilkanStruk();
    });
  });
}


// Tombol reset
const tombolReset = document.getElementById("btn-reset");

if (tombolReset) {
  tombolReset.addEventListener("click", function () {
    // Kosongkan daftar struk
    document.getElementById("list-struk").innerHTML = "";

    // Reset total bayar
    document.getElementById("total-bayar").textContent = "Total: Rp 0";

    // Reset array pesanan jika ada
    if (typeof pesanan !== "undefined") {
      pesanan.length = 0;
    }

    // Reset jumlah di slider (jika kamu punya counter)
    document.querySelectorAll(".jumlah").forEach(el => {
      if (el.tagName === "SPAN") {
        el.textContent = "0";
      } else if (el.tagName === "INPUT") {
        el.value = 0;
      }
    });

    console.log("Pesanan telah direset.");
  });
}
