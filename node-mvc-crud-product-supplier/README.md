# Hệ thống quản lý Sản phẩm & Nhà cung cấp

Ứng dụng web CRUD được xây dựng với Node.js, Express, MongoDB và Mongoose theo mô hình MVC.

## 🚀 Tính năng

### Quản lý Nhà cung cấp (Suppliers)
- ✅ Xem danh sách nhà cung cấp
- ✅ Thêm nhà cung cấp mới
- ✅ Chỉnh sửa thông tin nhà cung cấp
- ✅ Xóa nhà cung cấp
- ✅ Xem chi tiết nhà cung cấp

### Quản lý Sản phẩm (Products)
- ✅ Xem danh sách sản phẩm
- ✅ Thêm sản phẩm mới
- ✅ Chỉnh sửa thông tin sản phẩm
- ✅ Xóa sản phẩm
- ✅ Xem chi tiết sản phẩm
- ✅ Liên kết sản phẩm với nhà cung cấp

## 🛠️ Công nghệ sử dụng

- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose ODM
- **Template Engine**: EJS
- **Frontend**: Bootstrap 5, Font Awesome
- **Tools**: dotenv, body-parser, method-override

## 📋 Yêu cầu hệ thống

- Node.js (v14 trở lên)
- MongoDB (v4.4 trở lên)
- npm hoặc yarn

## ⚡ Cài đặt và chạy

### 1. Cài đặt dependencies
```bash
cd Phan1/node-mvc-crud-product-supplier
npm install
```

### 2. Cấu hình môi trường
Tạo file `.env` hoặc chỉnh sửa file `.env` có sẵn:
```env
MONGO_URI=mongodb://localhost:27017/crud_product_supplier
PORT=3000
NODE_ENV=development
```

### 3. Khởi động MongoDB
Đảm bảo MongoDB đang chạy trên máy của bạn.

### 4. Tạo dữ liệu mẫu (tuỳ chọn)
```bash
npm run seed
```

### 5. Chạy ứng dụng

#### Development mode (với nodemon):
```bash
npm run dev
```

#### Production mode:
```bash
npm start
```

### 6. Truy cập ứng dụng
Mở trình duyệt và truy cập: http://localhost:3000

## 📊 Cấu trúc cơ sở dữ liệu

### Collection: suppliers
```javascript
{
  eid: String,        // Mã nhà cung cấp (unique)
  name: String,       // Tên nhà cung cấp
  address: String,    // Địa chỉ
  phone: String,      // Số điện thoại
  createdAt: Date,    // Ngày tạo
  updatedAt: Date     // Ngày cập nhật
}
```

### Collection: products
```javascript
{
  eid: String,              // Mã sản phẩm (unique)
  name: String,             // Tên sản phẩm
  price: Number,            // Giá (VNĐ)
  quantity: Number,         // Số lượng
  sid: ObjectId,            // ID nhà cung cấp (reference)
  createdAt: Date,          // Ngày tạo
  updatedAt: Date           // Ngày cập nhật
}
```

## 🗂️ Cấu trúc thư mục

```
node-mvc-crud-product-supplier/
├── controllers/           # Controllers (MVC)
│   ├── supplierController.js
│   └── productController.js
├── models/               # Models (Mongoose schemas)
│   ├── Supplier.js
│   └── Product.js
├── routes/               # Routes (Express routes)
│   ├── supplierRoutes.js
│   └── productRoutes.js
├── views/                # Views (EJS templates)
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── suppliers/
│   │   ├── index.ejs
│   │   ├── new.ejs
│   │   └── edit.ejs
│   ├── products/
│   │   ├── index.ejs
│   │   ├── new.ejs
│   │   └── edit.ejs
│   ├── index.ejs
│   └── error.ejs
├── public/               # Static files
│   └── css/
│       └── style.css
├── .env                  # Environment variables
├── app.js                # Main application file
├── seed.js               # Database seeding
├── package.json          # Dependencies
└── README.md             # This file
```

## 🎯 API Endpoints

### Suppliers
- `GET /suppliers` - Danh sách nhà cung cấp
- `GET /suppliers/new` - Form thêm nhà cung cấp
- `POST /suppliers` - Tạo nhà cung cấp mới
- `GET /suppliers/:id` - Chi tiết nhà cung cấp
- `GET /suppliers/:id/edit` - Form chỉnh sửa nhà cung cấp
- `PUT /suppliers/:id` - Cập nhật nhà cung cấp
- `DELETE /suppliers/:id` - Xóa nhà cung cấp

### Products
- `GET /products` - Danh sách sản phẩm
- `GET /products/new` - Form thêm sản phẩm
- `POST /products` - Tạo sản phẩm mới
- `GET /products/:id` - Chi tiết sản phẩm
- `GET /products/:id/edit` - Form chỉnh sửa sản phẩm
- `PUT /products/:id` - Cập nhật sản phẩm
- `DELETE /products/:id` - Xóa sản phẩm

## 🔧 Scripts

- `npm start` - Chạy ứng dụng (production)
- `npm run dev` - Chạy ứng dụng với nodemon (development)
- `npm run seed` - Tạo dữ liệu mẫu

## 💡 Lưu ý

1. Đảm bảo MongoDB đã được cài đặt và chạy
2. Port mặc định là 3000, có thể thay đổi trong file `.env`
3. Dữ liệu mẫu bao gồm 5 nhà cung cấp và 12 sản phẩm
4. Ứng dụng hỗ trợ responsive design cho mobile

## 🚨 Xử lý lỗi

- Validation dữ liệu đầu vào
- Xử lý lỗi kết nối database
- Trang 404 cho route không tồn tại
- Error handling middleware

## 📸 Screenshots

- Trang chủ hiển thị overview của hệ thống
- Danh sách nhà cung cấp và sản phẩm dạng table
- Form thêm/sửa với validation
- Responsive design cho mobile

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón. Hãy tạo pull request hoặc mở issue để thảo luận.

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.