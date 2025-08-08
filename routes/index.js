var express = require("express");
var router = express.Router();
const authentication = require("../middleware/outh");
const controller = require("../controller");
// const isAdmin = require("../middleware/isAdmin");
const isAdminOrOwner = require("../middleware/isAdminOrOwner");

// Endpoint publik (tidak memerlukan otentikasi)
router.post("/users/register", controller.register);
router.post("/users/login", controller.login);

// Terapkan middleware otentikasi untuk semua route di bawah ini
router.use(authentication);

// Endpoint yang dilindungi oleh otentikasi
// PATCH /users/:id (Hanya admin yang bisa update pengguna lain)
router.patch("/users/:id", isAdminOrOwner, controller.update); // <-- Tambahkan isAdmin di sini
// DELETE /users/:id (Hanya admin yang bisa delete pengguna)
router.delete("/users/:id", isAdminOrOwner, controller.delete); // <-- Tambahkan isAdmin di sini

// GET /users (Mungkin hanya admin atau pengguna terotentikasi tertentu yang bisa melihat semua pengguna)
router.get("/users", isAdminOrOwner, controller.getUser); // <-- Opsional: jika hanya admin yang bisa melihat daftar lengkap
// GET /users/:id (Pengguna terotentikasi bisa melihat detail pengguna tertentu, termasuk diri sendiri)
router.get("/users/:id", isAdminOrOwner, controller.getUserId);

// Doktors
router.get("/doctors", isAdminOrOwner, controller.getDoctors);
router.post("/doctors/register", isAdminOrOwner, controller.registerDoktors);
router.patch("/doctors/:id", isAdminOrOwner, controller.updateDoktors);
router.delete("/doctors/:id", isAdminOrOwner, controller.deleteDoktors);

router.get("/todos", isAdminOrOwner, controller.getTodos);
router.post("/todos/register", isAdminOrOwner, controller.registerTodos);
router.patch("/todos/:id", isAdminOrOwner, controller.updateTodos);
router.delete("/todos/:id", isAdminOrOwner, controller.deleteTodos);

module.exports = router;
