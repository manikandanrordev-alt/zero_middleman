const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema(
  {
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ChatSession',
      required: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    proposerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recipientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    proposerRole: {
      type: String,
      enum: ['buyer', 'seller'],
      required: true,
    },
    recipientRole: {
      type: String,
      enum: ['buyer', 'seller'],
      required: true,
    },
    unitPricePaise: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: 'unitPricePaise must be an integer',
      },
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    totalPaise: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: 'totalPaise must be an integer',
      },
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'countered', 'expired', 'withdrawn'],
      default: 'pending',
    },
    parentOfferId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Offer',
      default: null,
    },
    expiresAt: {
      type: Date,
      required: true,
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

offerSchema.index({ sessionId: 1, status: 1 });

module.exports = mongoose.model('Offer', offerSchema);
