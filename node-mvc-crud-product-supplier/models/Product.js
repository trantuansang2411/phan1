const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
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
    price: {
        type: Number,
        required: true,
        min: 0
    },
    quantity: {
        type: Number,
        required: true,
        min: 0,
        default: 0
    },
    sid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Supplier',
        required: true
    }
}, {
    timestamps: true
});

// Tạo index cho eid và sid để tối ưu tìm kiếm
productSchema.index({ eid: 1 });
productSchema.index({ sid: 1 });

// Middleware để populate supplier khi query
productSchema.pre(/^find/, function (next) {
    this.populate('sid', 'eid name address phone');
    next();
});

module.exports = mongoose.model('Product', productSchema);