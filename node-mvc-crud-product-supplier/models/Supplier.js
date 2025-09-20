const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
    eid: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    address: {
        type: String,
        required: true,
        trim: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
});

// Tạo index cho eid để tối ưu tìm kiếm
supplierSchema.index({ eid: 1 });

module.exports = mongoose.model('Supplier', supplierSchema);