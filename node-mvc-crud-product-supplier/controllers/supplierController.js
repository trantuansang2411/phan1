const Supplier = require('../models/Supplier');

const supplierController = {
    // Hiển thị danh sách tất cả suppliers
    index: async (req, res) => {
        try {
            const suppliers = await Supplier.find().sort({ createdAt: -1 });
            res.render('suppliers/index', {
                suppliers,
                title: 'Quản lý Nhà Cung Cấp'
            });
        } catch (error) {
            console.error('Error fetching suppliers:', error);
            res.status(500).render('error', {
                message: 'Lỗi khi tải danh sách nhà cung cấp',
                error: error
            });
        }
    },

    // Hiển thị form tạo mới supplier
    create: async (req, res) => {
        try {
            res.render('suppliers/new', {
                title: 'Thêm Nhà Cung Cấp Mới',
                supplier: null,
                errors: null
            });
        } catch (error) {
            console.error('Error rendering create form:', error);
            res.status(500).render('error', {
                message: 'Lỗi khi tải form tạo nhà cung cấp',
                error: error
            });
        }
    },

    // Xử lý việc tạo mới supplier
    store: async (req, res) => {
        try {
            const { eid, name, address, phone } = req.body;

            // Validate dữ liệu
            if (!eid || !name || !address || !phone) {
                return res.status(400).render('suppliers/new', {
                    title: 'Thêm Nhà Cung Cấp Mới',
                    supplier: req.body,
                    errors: { message: 'Vui lòng điền đầy đủ thông tin' }
                });
            }

            // Kiểm tra xem EID đã tồn tại chưa
            const existingSupplier = await Supplier.findOne({ eid });
            if (existingSupplier) {
                return res.status(400).render('suppliers/new', {
                    title: 'Thêm Nhà Cung Cấp Mới',
                    supplier: req.body,
                    errors: { message: 'Mã nhà cung cấp đã tồn tại' }
                });
            }

            const supplier = new Supplier({
                eid,
                name,
                address,
                phone
            });

            await supplier.save();

            res.redirect('/suppliers');
        } catch (error) {
            console.error('Error creating supplier:', error);
            res.status(500).render('suppliers/new', {
                title: 'Thêm Nhà Cung Cấp Mới',
                supplier: req.body,
                errors: { message: 'Lỗi khi tạo nhà cung cấp: ' + error.message }
            });
        }
    },

    // Hiển thị form chỉnh sửa supplier
    edit: async (req, res) => {
        try {
            const supplier = await Supplier.findById(req.params.id);
            if (!supplier) {
                return res.status(404).render('error', {
                    message: 'Không tìm thấy nhà cung cấp',
                    error: { status: 404 }
                });
            }

            res.render('suppliers/edit', {
                supplier,
                title: 'Chỉnh Sửa Nhà Cung Cấp',
                errors: null
            });
        } catch (error) {
            console.error('Error fetching supplier for edit:', error);
            res.status(500).render('error', {
                message: 'Lỗi khi tải thông tin nhà cung cấp',
                error: error
            });
        }
    },

    // Xử lý việc cập nhật supplier
    update: async (req, res) => {
        try {
            const { eid, name, address, phone } = req.body;
            const supplierId = req.params.id;

            // Validate dữ liệu
            if (!eid || !name || !address || !phone) {
                const supplier = await Supplier.findById(supplierId);
                return res.status(400).render('suppliers/edit', {
                    title: 'Chỉnh Sửa Nhà Cung Cấp',
                    supplier: { ...supplier.toObject(), ...req.body },
                    errors: { message: 'Vui lòng điền đầy đủ thông tin' }
                });
            }

            // Kiểm tra xem EID đã tồn tại ở supplier khác chưa
            const existingSupplier = await Supplier.findOne({
                eid,
                _id: { $ne: supplierId }
            });
            if (existingSupplier) {
                const supplier = await Supplier.findById(supplierId);
                return res.status(400).render('suppliers/edit', {
                    title: 'Chỉnh Sửa Nhà Cung Cấp',
                    supplier: { ...supplier.toObject(), ...req.body },
                    errors: { message: 'Mã nhà cung cấp đã tồn tại' }
                });
            }

            const supplier = await Supplier.findByIdAndUpdate(
                supplierId,
                { eid, name, address, phone },
                { new: true, runValidators: true }
            );

            if (!supplier) {
                return res.status(404).render('error', {
                    message: 'Không tìm thấy nhà cung cấp',
                    error: { status: 404 }
                });
            }

            res.redirect('/suppliers');
        } catch (error) {
            console.error('Error updating supplier:', error);
            const supplier = await Supplier.findById(req.params.id);
            res.status(500).render('suppliers/edit', {
                title: 'Chỉnh Sửa Nhà Cung Cấp',
                supplier: { ...supplier.toObject(), ...req.body },
                errors: { message: 'Lỗi khi cập nhật nhà cung cấp: ' + error.message }
            });
        }
    },

    // Xóa supplier
    destroy: async (req, res) => {
        try {
            const supplier = await Supplier.findByIdAndDelete(req.params.id);

            if (!supplier) {
                return res.status(404).render('error', {
                    message: 'Không tìm thấy nhà cung cấp',
                    error: { status: 404 }
                });
            }

            res.redirect('/suppliers');
        } catch (error) {
            console.error('Error deleting supplier:', error);
            res.status(500).render('error', {
                message: 'Lỗi khi xóa nhà cung cấp',
                error: error
            });
        }
    }
};

module.exports = supplierController;