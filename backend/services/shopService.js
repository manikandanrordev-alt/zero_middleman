const Shop = require('../models/Shop');
const { AppError } = require('../utils/errorHandler');

const ALLOWED_SORT_FIELDS = new Set(['createdAt', 'name', 'rating', 'distanceKm', 'dealsCount']);

async function listShops(query = {}) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 10));
  const skip = (page - 1) * limit;

  const filter = { status: 'active' };
  if (query.category) filter.category = query.category;
  if (query.district) filter.district = query.district;
  if (query.maxDistance !== undefined) {
    filter.distanceKm = { $lte: Number(query.maxDistance) };
  }
  if (query.q || query.search) {
    const term = String(query.q || query.search).trim();
    const regex = new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: regex }, { description: regex }, { district: regex }];
  }

  const sortField = ALLOWED_SORT_FIELDS.has(query.sortBy) ? query.sortBy : 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

  const [items, total] = await Promise.all([
    Shop.find(filter).sort({ [sortField]: sortOrder }).skip(skip).limit(limit),
    Shop.countDocuments(filter),
  ]);

  return {
    data: items.map((doc) => doc.toJSON()),
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };
}

async function getShopById(shopId) {
  const shop = await Shop.findById(shopId);
  if (!shop) {
    throw new AppError('Shop not found', 404);
  }
  return shop.toJSON();
}

async function createShop(sellerId, payload) {
  const shop = await Shop.create({
    sellerId,
    name: payload.name,
    category: payload.category,
    district: payload.district,
    state: payload.state,
    ward: payload.ward || '',
    distanceKm: payload.distanceKm || 0,
    badge: payload.badge || 'Verified Local Vendor',
    banner: payload.banner || '',
    description: payload.description,
    sellerName: payload.sellerName || '',
    sellerTitle: payload.sellerTitle || '',
    operatingHours: payload.operatingHours || '9:00 AM - 6:00 PM',
    certifications: Array.isArray(payload.certifications) ? payload.certifications : [],
  });

  return shop.toJSON();
}

async function updateShop(shopId, user, payload) {
  const shop = await Shop.findById(shopId);
  if (!shop) {
    throw new AppError('Shop not found', 404);
  }

  if (user.role !== 'admin' && String(shop.sellerId) !== String(user._id)) {
    throw new AppError('You do not have permission to update this shop', 403);
  }

  const updatableFields = [
    'name',
    'category',
    'district',
    'state',
    'ward',
    'distanceKm',
    'badge',
    'banner',
    'description',
    'sellerName',
    'sellerTitle',
    'operatingHours',
    'certifications',
  ];

  for (const field of updatableFields) {
    if (payload[field] !== undefined) {
      shop[field] = payload[field];
    }
  }

  await shop.save();
  return shop.toJSON();
}

module.exports = {
  listShops,
  getShopById,
  createShop,
  updateShop,
  ALLOWED_SORT_FIELDS,
};
