/**
 * Middleware untuk memeriksa apakah pengguna yang terotentikasi adalah
 * pemilik sumber daya yang diminta ATAU seorang administrator.
 * Middleware ini mengasumsikan bahwa:
 * 1. Middleware 'authentication' telah berjalan dan melampirkan req.user.
 * 2. ID sumber daya yang diminta tersedia di req.params.id.
 *
 * @param {Object} req Objek permintaan Express.
 * @param {Object} res Objek respons Express.
 * @param {Function} next Fungsi middleware berikutnya.
 */
async function isAdminOrOwner(req, res, next) {
  try {
    const requestedResourceId = req.params.id; // ID dari sumber daya yang diminta di URL (misal: /users/:id)
    const authenticatedUserId = req.user.id; // ID pengguna yang sudah terotentikasi dari JWT
    const authenticatedUserIsAdmin = req.user.admin; // Status admin dari JWT
    // console.log(
    //   "Tipe data requestedResourceId:",
    //   typeof requestedResourceId,
    //   "dan Tipe data authenticatedUserId:",
    //   typeof authenticatedUserId
    // );

    // Cek apakah pengguna terotentikasi adalah seorang admin.
    // Jika ya, izinkan akses tanpa pemeriksaan lebih lanjut.
    if (authenticatedUserIsAdmin) {
      return next();
    }

    // Cek apakah pengguna terotentikasi adalah pemilik sumber daya yang diminta.
    // ID yang diminta (dari URL) harus sama dengan ID pengguna yang terotentikasi.
    if (parseInt(requestedResourceId) === authenticatedUserId) {
      return next();
    }

    // Jika tidak ada kondisi di atas yang terpenuhi, berarti pengguna tidak memiliki izin.
    const error = new Error(
      "Anda tidak memiliki izin untuk mengakses sumber daya ini."
    );
    error.statusCode = 403; // Forbidden
    next(error);
  } catch (error) {
    // Tangani error tak terduga yang mungkin terjadi
    console.error("Error dalam middleware isOwnerOrAdmin:", error.message);
    next(error);
  }
}
module.exports = isAdminOrOwner;
