const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

const productController = {
    // Hiển thị danh sách tất cả products
    index: async (req, res) => {
        try {
            const products = await Product.find().sort({ createdAt: -1 });
            res.render('products/index', {
                products,
                title: 'Quản lý Sản Phẩm'
            });
        } catch (error) {
            console.error('Error fetching products:', error);
            res.status(500).render('error', {
                message: 'Lỗi khi tải danh sách sản phẩm',
                error: error
            });
        }
    },

    // Hiển thị form tạo mới product
    create: async (req, res) => {
        try {
            const suppliers = await Supplier.find().sort({ name: 1 });
            res.render('products/new', {
                title: 'Thêm Sản Phẩm Mới',
                product: null,
                suppliers,
                errors: null
            });
        } catch (error) {
            console.error('Error rendering create form:', error);
            res.status(500).render('error', {
                message: 'Lỗi khi tải form tạo sản phẩm',
                error: error
            });
        }
    },

    // Xử lý việc tạo mới product
    store: async (req, res) => {
        try {
            const { eid, name, price, quantity, sid } = req.body;

            // Validate dữ liệu
            if (!eid || !name || !price || quantity === undefined || !sid) {
                const suppliers = await Supplier.find().sort({ name: 1 });
                return res.status(400).render('products/new', {
                    title: 'Thêm Sản Phẩm Mới',
                    product: req.body,
                    suppliers,
                    errors: { message: 'Vui lòng điền đầy đủ thông tin' }
                });
            }

            // Validate số
            if (isNaN(price) || price < 0) {
                const suppliers = await Supplier.find().sort({ name: 1 });
                return res.status(400).render('products/new', {
                    title: 'Thêm Sản Phẩm Mới',
                    product: req.body,
                    suppliers,
                    errors: { message: 'Giá phải là số dương' }
                });
            }

            if (isNaN(quantity) || quantity < 0) {
                const suppliers = await Supplier.find().sort({ name: 1 });
                return res.status(400).render('products/new', {
                    title: 'Thêm Sản Phẩm Mới',
                    product: req.body,
                    suppliers,
                    errors: { message: 'Số lượng phải là số không âm' }
                });
            }

            // Kiểm tra xem EID đã tồn tại chưa
            const existingProduct = await Product.findOne({ eid });
            if (existingProduct) {
                const suppliers = await Supplier.find().sort({ name: 1 });
                return res.status(400).render('products/new', {
                    title: 'Thêm Sản Phẩm Mới',
                    product: req.body,
                    suppliers,
                    errors: { message: 'Mã sản phẩm đã tồn tại' }
                });
            }

            // Kiểm tra supplier có tồn tại không
            const supplier = await Supplier.findById(sid);
            if (!supplier) {
                const suppliers = await Supplier.find().sort({ name: 1 });
                return res.status(400).render('products/new', {
                    title: 'Thêm Sản Phẩm Mới',
                    product: req.body,
                    suppliers,
                    errors: { message: 'Nhà cung cấp không tồn tại' }
                });
            }

            const product = new Product({
                eid,
                name,
                price: parseFloat(price),
                quantity: parseInt(quantity),
                sid
            });

            await product.save();

            res.redirect('/products');
        } catch (error) {
            console.error('Error creating product:', error);
            const suppliers = await Supplier.find().sort({ name: 1 });
            res.status(500).render('products/new', {
                title: 'Thêm Sản Phẩm Mới',
                product: req.body,
                suppliers,
                errors: { message: 'Lỗi khi tạo sản phẩm: ' + error.message }
            });
        }
    },

    // Hiển thị form chỉnh sửa product
    edit: async (req, res) => {
        try {
            const product = await Product.findById(req.params.id);
            const suppliers = await Supplier.find().sort({ name: 1 });

            if (!product) {
                return res.status(404).render('error', {
                    message: 'Không tìm thấy sản phẩm',
                    error: { status: 404 }
                });
            }

            res.render('products/edit', {
                product,
                suppliers,
                title: 'Chỉnh Sửa Sản Phẩm',
                errors: null
            });
        } catch (error) {
            console.error('Error fetching product for edit:', error);
            res.status(500).render('error', {
                message: 'Lỗi khi tải thông tin sản phẩm',
                error: error
            });
        }
    },

    // Xử lý việc cập nhật product
    update: async (req, res) => {
        try {
            const { eid, name, price, quantity, sid } = req.body;
            const productId = req.params.id;

            // Validate dữ liệu
            if (!eid || !name || !price || quantity === undefined || !sid) {
                const product = await Product.findById(productId);
                const suppliers = await Supplier.find().sort({ name: 1 });
                return res.status(400).render('products/edit', {
                    title: 'Chỉnh Sửa Sản Phẩm',
                    product: { ...product.toObject(), ...req.body },
                    suppliers,
                    errors: { message: 'Vui lòng điền đầy đủ thông tin' }
                });
            }

            // Validate số
            if (isNaN(price) || price < 0) {
                const product = await Product.findById(productId);
                const suppliers = await Supplier.find().sort({ name: 1 });
                return res.status(400).render('products/edit', {
                    title: 'Chỉnh Sửa Sản Phẩm',
                    product: { ...product.toObject(), ...req.body },
                    suppliers,
                    errors: { message: 'Giá phải là số dương' }
                });
            }

            if (isNaN(quantity) || quantity < 0) {
                const product = await Product.findById(productId);
                const suppliers = await Supplier.find().sort({ name: 1 });
                return res.status(400).render('products/edit', {
                    title: 'Chỉnh Sửa Sản Phẩm',
                    product: { ...product.toObject(), ...req.body },
                    suppliers,
                    errors: { message: 'Số lượng phải là số không âm' }
                });
            }

            // Kiểm tra xem EID đã tồn tại ở product khác chưa
            const existingProduct = await Product.findOne({
                eid,
                _id: { $ne: productId }
            });
            if (existingProduct) {
                const product = await Product.findById(productId);
                const suppliers = await Supplier.find().sort({ name: 1 });
                return res.status(400).render('products/edit', {
                    title: 'Chỉnh Sửa Sản Phẩm',
                    product: { ...product.toObject(), ...req.body },
                    suppliers,
                    errors: { message: 'Mã sản phẩm đã tồn tại' }
                });
            }

            // Kiểm tra supplier có tồn tại không
            const supplier = await Supplier.findById(sid);
            if (!supplier) {
                const product = await Product.findById(productId);
                const suppliers = await Supplier.find().sort({ name: 1 });
                return res.status(400).render('products/edit', {
                    title: 'Chỉnh Sửa Sản Phẩm',
                    product: { ...product.toObject(), ...req.body },
                    suppliers,
                    errors: { message: 'Nhà cung cấp không tồn tại' }
                });
            }

            const product = await Product.findByIdAndUpdate(
                productId,
                {
                    eid,
                    name,
                    price: parseFloat(price),
                    quantity: parseInt(quantity),
                    sid
                },
                { new: true, runValidators: true }
            );

            if (!product) {
                return res.status(404).render('error', {
                    message: 'Không tìm thấy sản phẩm',
                    error: { status: 404 }
                });
            }

            res.redirect('/products');
        } catch (error) {
            console.error('Error updating product:', error);
            const product = await Product.findById(req.params.id);
            const suppliers = await Supplier.find().sort({ name: 1 });
            res.status(500).render('products/edit', {
                title: 'Chỉnh Sửa Sản Phẩm',
                product: { ...product.toObject(), ...req.body },
                suppliers,
                errors: { message: 'Lỗi khi cập nhật sản phẩm: ' + error.message }
            });
        }
    },

    // Xóa product
    destroy: async (req, res) => {
        try {
            const product = await Product.findByIdAndDelete(req.params.id);

            if (!product) {
                return res.status(404).render('error', {
                    message: 'Không tìm thấy sản phẩm',
                    error: { status: 404 }
                });
            }

            res.redirect('/products');
        } catch (error) {
            console.error('Error deleting product:', error);
            res.status(500).render('error', {
                message: 'Lỗi khi xóa sản phẩm',
                error: error
            });
        }
    }
};

module.exports = productController;