const mongoose = require('mongoose');

const chatSessionSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Shop',
      required: true,
    },
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'agreed', 'rejected', 'expired', 'withdrawn', 'closed'],
      default: 'active',
    },
    counterRoundCount: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    lastMessageAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = String(ret._id);
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

chatSessionSchema.index({ buyerId: 1, productId: 1 });
chatSessionSchema.index({ sellerId: 1, status: 1 });

module.exports = mongoose.model('ChatSession', chatSessionSchema);
