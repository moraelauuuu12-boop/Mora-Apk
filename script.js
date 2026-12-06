// Tahun footer otomatis mengikuti tahun perangkat pengunjung.
document.getElementById("year").textContent = new Date().getFullYear();

// Buka link eksternal melalui tab baru; tautan tetap bisa digunakan tanpa JavaScript.
document.querySelectorAll('a[target="_blank"]').forEach((link) => {
  link.addEventListener("click", () => {
    link.setAttribute("rel", "noopener noreferrer");
  });
});
