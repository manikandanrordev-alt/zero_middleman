const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Shop',
      required: true,
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    shopName: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: 200,
    },
    category: {
      type: String,
      required: true,
      enum: ['vegetables', 'groceries', 'handicrafts', 'textiles', 'home', 'specialty'],
    },
    unit: {
      type: String,
      required: true,
      trim: true,
    },
    basePricePaise: {
      type: Number,
      required: true,
      min: [1, 'Base price must be positive integer paise'],
      validate: {
        validator: Number.isInteger,
        message: 'basePricePaise must be an integer',
      },
    },
    floorPricePaise: {
      type: Number,
      default: null,
      select: false,
      validate: {
        validator: (v) => v === null || (Number.isInteger(v) && v >= 0),
        message: 'floorPricePaise must be a non-negative integer',
      },
    },
    minOrderQty: {
      type: Number,
      required: true,
      default: 1,
      min: 1,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    distanceKm: {
      type: Number,
      default: 0,
      min: 0,
    },
    image: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    visitCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = String(ret._id);
        delete ret._id;
        delete ret.__v;
        delete ret.floorPricePaise;
        return ret;
      },
    },
  }
);

productSchema.index({ shopId: 1, isActive: 1 });
productSchema.index({ sellerId: 1 });
productSchema.index({ category: 1, basePricePaise: 1 });
productSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
