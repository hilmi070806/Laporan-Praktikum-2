// ---------- Fungsi Sembunyikan Konten ----------
function toggleContent(element) {
    let content = element.nextElementSibling;
    let confirmHide = confirm("Apakah Anda ingin menyembunyikan konten ini?");
    if (confirmHide) {
        content.style.display = "none";
    } else {
        content.style.display = "block";
    }
}

// ---------- Fungsi Ganti Mode ----------
function toggleMode() {
    document.body.classList.toggle('messy');
}
