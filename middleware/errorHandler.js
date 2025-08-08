// middleware/errorHandler.js

/**
 * Middleware penanganan error terpusat untuk aplikasi Express.
 * Fungsi ini akan menangkap error yang diteruskan oleh `next(error)`.
 * Ini memastikan bahwa respons error selalu dalam format JSON.
 *
 * @param {Error} err Objek error yang diteruskan.
 * @param {Object} req Objek permintaan Express.
 * @param {Object} res Objek respons Express.
 * @param {Function} next Fungsi middleware berikutnya (tidak selalu digunakan di sini).
 */
function errorHandler(err, req, res, next) {
  // Log error ke konsol server untuk debugging.
  console.error("Terjadi Error di Server:", err.message);
  console.error("Stack Trace Error:", err.stack);

  // Tentukan status kode HTTP.
  const statusCode = err.statusCode || 500;

  // Tentukan pesan error yang akan dikirim ke klien.
  const message = err.message || "Terjadi kesalahan internal server.";

  // Kirim respons JSON ke klien.
  res.status(statusCode).json({
    status: "error",
    message: message,
    // errorDetail: process.env.NODE_ENV === 'development' ? err.stack : undefined, // Opsional untuk dev
  });
}

module.exports = errorHandler;
