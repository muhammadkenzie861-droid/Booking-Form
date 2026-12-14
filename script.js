const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const tombolKembali = document.getElementById("tombolKembali");

const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputDate = document.getElementById("berangkat");
const pesanError = document.getElementById("pesanError");

const outNama = document.getElementById("outNama");
const outPaket = document.getElementById("outPaket");
const outBerangkat = document.getElementById("outBerangkat");
const outDurasi = document.getElementById("outDurasi");
const outPeserta = document.getElementById("outPeserta");
const outHarga = document.getElementById("outHarga");
const outTotal = document.getElementById("outTotal");

const dataPaket = {
  "Bali Escape": { durasi: "3 Hari 2 Malam", harga: 2450000 },
  "Bromo Sunrise Trip": { durasi: "2 Hari 1 Malam", harga: 1350000 },
  "Raja Ampat Discovery": { durasi: "4 Hari 3 Malam", harga: 5750000 },
  "Labuan Bajo Explorer": { durasi: "3 Hari 2 Malam", harga: 3950000 }
};

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function formatTanggal(value) {
  const [tahun, bulan, hari] = value.split("-").map(Number);
  const tanggal = new Date(tahun, bulan - 1, hari);
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function getTanggalHariIni() {
  const hariIni = new Date();
  const offset = hariIni.getTimezoneOffset();
  return new Date(hariIni.getTime() - offset * 60 * 1000).toISOString().split("T")[0];
}

inputDate.min = getTanggalHariIni();

formBooking.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = inputNama.value.trim();
  const paket = inputPaket.value;
  const jumlah = Number(inputJumlah.value);
  const tanggal = inputDate.value;
  const daftarError = [];

  if (nama === "") {
    daftarError.push("Nama pemesan wajib diisi.");
  } else if (nama.length < 3) {
    daftarError.push("Nama pemesan minimal 3 karakter.");
  }

  if (paket === "") {
    daftarError.push("Paket wajib dipilih.");
  }

  if (inputJumlah.value === "") {
    daftarError.push("Jumlah orang wajib diisi.");
  } else if (!Number.isInteger(jumlah) || jumlah < 1) {
    daftarError.push("Jumlah orang harus bilangan bulat minimal 1.");
  } else if (jumlah > 20) {
    daftarError.push("Jumlah orang tidak boleh lebih dari 20.");
  }

  if (tanggal === "") {
    daftarError.push("Tanggal berangkat wajib diisi.");
  } else if (tanggal < getTanggalHariIni()) {
    daftarError.push("Tanggal berangkat tidak boleh sebelum hari ini.");
  }

  if (daftarError.length > 0) {
    pesanError.innerHTML = daftarError.join("<br>");
    pesanError.classList.remove("d-none");
    return;
  }

  const detail = dataPaket[paket];
  const total = detail.harga * jumlah;

  outNama.textContent = nama;
  outPaket.textContent = paket;
  outBerangkat.textContent = formatTanggal(tanggal);
  outDurasi.textContent = detail.durasi;
  outPeserta.textContent = jumlah + " orang";
  outHarga.textContent = formatRupiah(detail.harga);
  outTotal.textContent = formatRupiah(total);

  pesanError.classList.add("d-none");
  bagianForm.classList.add("d-none");
  bagianInvoice.classList.remove("d-none");
});

tombolKembali.addEventListener("click", function () {
  formBooking.reset();
  inputDate.min = getTanggalHariIni();
  pesanError.classList.add("d-none");
  bagianInvoice.classList.add("d-none");
  bagianForm.classList.remove("d-none");
  inputNama.focus();
});
