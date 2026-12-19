const Product = require('../models/Product');
const Shop = require('../models/Shop');
const { AppError } = require('../utils/errorHandler');

const ALLOWED_SORT_FIELDS = new Set(['createdAt', 'name', 'basePricePaise', 'distanceKm', 'visitCount']);

async function listProducts(query = {}) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 10));
  const skip = (page - 1) * limit;

  const filter = { isActive: true };
  if (query.category && query.category !== 'all') filter.category = query.category;
  if (query.shopId) filter.shopId = query.shopId;
  if (query.maxDistance !== undefined) {
    filter.distanceKm = { $lte: Number(query.maxDistance) };
  }
  if (query.q || query.search) {
    const term = String(query.q || query.search).trim();
    const regex = new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: regex }, { description: regex }, { shopName: regex }];
  }

  const sortField = ALLOWED_SORT_FIELDS.has(query.sortBy) ? query.sortBy : 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

  const [items, total] = await Promise.all([
    Product.find(filter).sort({ [sortField]: sortOrder }).skip(skip).limit(limit),
    Product.countDocuments(filter),
  ]);

  return {
    data: items.map((doc) => doc.toJSON()),
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };
}

async function getProductById(productId) {
  const product = await Product.findOne({ _id: productId, isActive: true });
  if (!product) {
    throw new AppError('Product not found', 404);
  }
  return product.toJSON();
}

async function createProduct(user, payload) {
  const shop = await Shop.findById(payload.shopId);
  if (!shop) {
    throw new AppError('Referenced shop not found', 404);
  }

  if (user.role !== 'admin' && String(shop.sellerId) !== String(user._id)) {
    throw new AppError('You can only add products to your own shop', 403);
  }

  const product = await Product.create({
    shopId: shop._id,
    sellerId: shop.sellerId,
    shopName: shop.name,
    name: payload.name,
    category: payload.category,
    unit: payload.unit,
    basePricePaise: payload.basePricePaise,
    floorPricePaise: payload.floorPricePaise ?? null,
    minOrderQty: payload.minOrderQty || 1,
    stock: payload.stock ?? 0,
    distanceKm: payload.distanceKm ?? shop.distanceKm ?? 0,
    image: payload.image || '',
    description: payload.description,
  });

  return product.toJSON();
}

async function updateProduct(productId, user, payload) {
  const product = await Product.findOne({ _id: productId, isActive: true });
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  if (user.role !== 'admin' && String(product.sellerId) !== String(user._id)) {
    throw new AppError('You do not have permission to update this product', 403);
  }

  const updatableFields = [
    'name',
    'category',
    'unit',
    'basePricePaise',
    'floorPricePaise',
    'minOrderQty',
    'stock',
    'distanceKm',
    'image',
    'description',
  ];

  for (const field of updatableFields) {
    if (payload[field] !== undefined) {
      product[field] = payload[field];
    }
  }

  await product.save();
  return product.toJSON();
}

async function deleteProduct(productId, user) {
  const product = await Product.findOne({ _id: productId, isActive: true });
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  if (user.role !== 'admin' && String(product.sellerId) !== String(user._id)) {
    throw new AppError('You do not have permission to delete this product', 403);
  }

  product.isActive = false;
  await product.save();
}

module.exports = {
  listProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  ALLOWED_SORT_FIELDS,
};
