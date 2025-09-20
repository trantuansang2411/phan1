const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

// GET /suppliers - Hiển thị danh sách suppliers
router.get('/', supplierController.index);

// GET /suppliers/new - Hiển thị form tạo supplier mới
router.get('/new', supplierController.create);

// POST /suppliers - Tạo supplier mới
router.post('/', supplierController.store);

// GET /suppliers/:id/edit - Hiển thị form chỉnh sửa supplier
router.get('/:id/edit', supplierController.edit);

// PUT /suppliers/:id - Cập nhật supplier
router.put('/:id', supplierController.update);

// DELETE /suppliers/:id - Xóa supplier
router.delete('/:id', supplierController.destroy);

module.exports = router;