const jwt = require("jsonwebtoken");
const { User } = require("../models");

async function authentication(req, res, next) {
  try {
    const aksestoken = req.headers.authorization;
    // 1. Periksa apakah header Authorization ada dan formatnya benar
    if (!aksestoken || !aksestoken.startsWith("Bearer ")) {
      const error = new Error(
        "Token otentikasi tidak ditemukan atau format tidak valid."
      );
      error.statusCode = 401; // Unauthorized
      return next(error);
    }

    const token = aksestoken.split(" ")[1];

    // 2. Verifikasi token JWT
    const payload = jwt.verify(token, process.env.key);

    // 3. Cari pengguna di database
    const data = await User.findOne({ where: { id: payload.id } });

    // 4. Periksa apakah pengguna ditemukan
    if (!data) {
      const error = new Error("Pengguna tidak ditemukan.");
      error.statusCode = 404; // Not Found (atau 401 jika Anda ingin lebih umum)
      return next(error);
    }

    // 5. Lampirkan data pengguna ke objek req
    req.user = {
      id: data.dataValues.id,
      name: data.dataValues.name,
      admin: data.dataValues.is_admin,
    };

    // 6. Lanjutkan ke middleware/route berikutnya
    next();
  } catch (error) {
    // Log error untuk debugging di server
    console.error("Error otentikasi:", error.message);
    console.error("Stack Trace:", error.stack);

    // Menentukan status kode berdasarkan jenis error JWT
    if (error.name === "TokenExpiredError") {
      error.statusCode = 401; // Unauthorized
      error.message = "Token otentikasi telah kadaluarsa.";
    } else if (error.name === "JsonWebTokenError") {
      error.statusCode = 401; // Unauthorized
      error.message = "Token otentikasi tidak valid.";
    } else {
      // Untuk error lainnya (misalnya masalah database), default ke 500
      error.statusCode = error.statusCode || 500;
      error.message =
        error.message || "Terjadi kesalahan server saat otentikasi.";
    }

    // Teruskan error ke middleware penanganan error terpusat
    next(error);
  }
}

module.exports = authentication;
