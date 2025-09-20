const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// GET /products - Hiển thị danh sách products
router.get('/', productController.index);

// GET /products/new - Hiển thị form tạo product mới
router.get('/new', productController.create);

// POST /products - Tạo product mới
router.post('/', productController.store);

// GET /products/:id/edit - Hiển thị form chỉnh sửa product
router.get('/:id/edit', productController.edit);

// PUT /products/:id - Cập nhật product
router.put('/:id', productController.update);

// DELETE /products/:id - Xóa product
router.delete('/:id', productController.destroy);

module.exports = router;