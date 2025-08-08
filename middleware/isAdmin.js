async function isAdmin(req, res, next) {
  try {
    // req.user disetel oleh middleware authentication Anda.
    // Pastikan `req.user` ada dan properti `admin` (atau `is_admin`) adalah true.
    if (req.user && req.user.admin) {
      // Jika pengguna adalah admin, lanjutkan ke middleware/route berikutnya.
      next();
    } else {
      // Jika pengguna tidak terotentikasi atau bukan admin,
      // buat dan teruskan error ke middleware penanganan error terpusat.
      const error = new Error(
        "Anda tidak memiliki izin untuk melakukan tindakan ini. Akses Ditolak."
      );
      error.statusCode = 403; // Forbidden
      next(error);
    }
  } catch (error) {
    // Tangani error tak terduga yang mungkin terjadi di dalam middleware ini.
    // Log error untuk debugging.
    console.error("Error dalam middleware isAdmin:", error.message);
    console.error("Stack Trace:", error.stack);

    // Teruskan error ke middleware penanganan error terpusat.
    next(error);
  }
}

module.exports = isAdmin;
