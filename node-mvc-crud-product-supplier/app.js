require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path');

// Import routes
const supplierRoutes = require('./routes/supplierRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Kết nối MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/crud_product_supplier', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => {
        console.log('✅ Kết nối MongoDB thành công!');
    })
    .catch(err => {
        console.error('❌ Lỗi kết nối MongoDB:', err.message);
        process.exit(1);
    });

// Middleware setup
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method')); // Hỗ trợ PUT và DELETE trong form HTML
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', {
        title: 'Lỗi Server',
        message: 'Đã xảy ra lỗi không mong muốn',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

// Routes setup
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Trang chủ - Quản lý Sản phẩm & Nhà cung cấp'
    });
});

// API Routes
app.use('/suppliers', supplierRoutes);
app.use('/products', productRoutes);

// 404 handler
app.use('*', (req, res) => {
    res.status(404).render('error', {
        title: 'Không tìm thấy trang',
        message: 'Trang bạn đang tìm kiếm không tồn tại',
        error: { status: 404 }
    });
});

// Graceful shutdown
process.on('SIGTERM', async () => {
    console.log('🔄 Đang tắt server...');
    await mongoose.connection.close();
    process.exit(0);
});

process.on('SIGINT', async () => {
    console.log('\n🔄 Đang tắt server...');
    await mongoose.connection.close();
    process.exit(0);
});

// Start server
app.listen(PORT, () => {
    console.log('🚀 Server đang chạy tại:');
    console.log(`   http://localhost:${PORT}`);
    console.log('📝 Môi trường:', process.env.NODE_ENV || 'development');
    console.log('💾 Database:', process.env.MONGO_URI || 'mongodb://localhost:27017/crud_product_supplier');
});

module.exports = app;