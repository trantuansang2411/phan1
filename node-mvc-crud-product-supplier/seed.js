require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

// Kết nối MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/crud_product_supplier', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Dữ liệu mẫu cho Suppliers
const sampleSuppliers = [
    {
        eid: 'NCC001',
        name: 'Công ty TNHH ABC',
        address: '123 Nguyễn Văn Linh, Quận 7, TP.HCM',
        phone: '0283456789'
    },
    {
        eid: 'NCC002',
        name: 'Công ty Cổ phần XYZ',
        address: '456 Lê Văn Việt, Quận 9, TP.HCM',
        phone: '0287654321'
    },
    {
        eid: 'NCC003',
        name: 'Tập đoàn DEF',
        address: '789 Võ Văn Ngân, Thủ Đức, TP.HCM',
        phone: '0281234567'
    },
    {
        eid: 'NCC004',
        name: 'Công ty TNHH GHI',
        address: '321 Phạm Văn Đồng, Gò Vấp, TP.HCM',
        phone: '0289876543'
    },
    {
        eid: 'NCC005',
        name: 'Công ty Cổ phần JKL',
        address: '654 Quang Trung, Gò Vấp, TP.HCM',
        phone: '0285555555'
    }
];

const seedDatabase = async () => {
    try {
        console.log('🔄 Đang xóa dữ liệu cũ...');

        // Xóa dữ liệu cũ
        await Product.deleteMany({});
        await Supplier.deleteMany({});

        console.log('✅ Đã xóa dữ liệu cũ');

        // Tạo suppliers mới
        console.log('🔄 Đang tạo nhà cung cấp mẫu...');
        const createdSuppliers = await Supplier.insertMany(sampleSuppliers);
        console.log(`✅ Đã tạo ${createdSuppliers.length} nhà cung cấp`);

        // Dữ liệu mẫu cho Products (sử dụng ID của suppliers vừa tạo)
        const sampleProducts = [
            {
                eid: 'SP001',
                name: 'Laptop Dell Inspiron 15',
                price: 15000000,
                quantity: 50,
                sid: createdSuppliers[0]._id
            },
            {
                eid: 'SP002',
                name: 'iPhone 15 Pro Max',
                price: 35000000,
                quantity: 30,
                sid: createdSuppliers[0]._id
            },
            {
                eid: 'SP003',
                name: 'Samsung Galaxy S24',
                price: 25000000,
                quantity: 25,
                sid: createdSuppliers[1]._id
            },
            {
                eid: 'SP004',
                name: 'iPad Air M2',
                price: 18000000,
                quantity: 40,
                sid: createdSuppliers[1]._id
            },
            {
                eid: 'SP005',
                name: 'MacBook Air M3',
                price: 28000000,
                quantity: 20,
                sid: createdSuppliers[2]._id
            },
            {
                eid: 'SP006',
                name: 'Apple Watch Series 9',
                price: 12000000,
                quantity: 60,
                sid: createdSuppliers[2]._id
            },
            {
                eid: 'SP007',
                name: 'Sony WH-1000XM5',
                price: 8000000,
                quantity: 35,
                sid: createdSuppliers[3]._id
            },
            {
                eid: 'SP008',
                name: 'Canon EOS R6 Mark II',
                price: 45000000,
                quantity: 15,
                sid: createdSuppliers[3]._id
            },
            {
                eid: 'SP009',
                name: 'Nintendo Switch OLED',
                price: 9000000,
                quantity: 45,
                sid: createdSuppliers[4]._id
            },
            {
                eid: 'SP010',
                name: 'PlayStation 5',
                price: 15000000,
                quantity: 10,
                sid: createdSuppliers[4]._id
            },
            {
                eid: 'SP011',
                name: 'Xiaomi Mi 14',
                price: 12000000,
                quantity: 0, // Hết hàng
                sid: createdSuppliers[1]._id
            },
            {
                eid: 'SP012',
                name: 'Surface Pro 9',
                price: 22000000,
                quantity: 18,
                sid: createdSuppliers[0]._id
            }
        ];

        // Tạo products mới
        console.log('🔄 Đang tạo sản phẩm mẫu...');
        const createdProducts = await Product.insertMany(sampleProducts);
        console.log(`✅ Đã tạo ${createdProducts.length} sản phẩm`);

        console.log('\n🎉 HOÀN THÀNH TẠO DỮ LIỆU MẪU!');
        console.log('📊 Thống kê:');
        console.log(`   - Nhà cung cấp: ${createdSuppliers.length}`);
        console.log(`   - Sản phẩm: ${createdProducts.length}`);
        console.log('\n🚀 Bạn có thể chạy server bằng: npm start');
        console.log('🌐 Hoặc chạy dev mode bằng: npm run dev');

    } catch (error) {
        console.error('❌ Lỗi khi tạo dữ liệu mẫu:', error);
    } finally {
        // Đóng kết nối
        await mongoose.connection.close();
        console.log('🔌 Đã đóng kết nối MongoDB');
        process.exit(0);
    }
};

// Chạy seed function
console.log('🌱 Bắt đầu tạo dữ liệu mẫu...');
console.log('🔗 Database:', process.env.MONGO_URI || 'mongodb://localhost:27017/crud_product_supplier');
console.log();

seedDatabase();