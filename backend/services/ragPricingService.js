const Product = require('../models/Product');
const Offer = require('../models/Offer');
const { AppError } = require('../utils/errorHandler');

// Regional APMC / Mandi reference corpus (paise per unit) for RAG grounding
const MANDI_REFERENCE_CORPUS = {
  vegetables: { minFactor: 0.72, maxFactor: 0.94, source: 'Agmarknet Regional APMC Arrivals' },
  groceries: { minFactor: 0.80, maxFactor: 0.96, source: 'Spices Board & Mandi Wholesale Index' },
  textiles: { minFactor: 0.82, maxFactor: 0.95, source: 'Handloom Cluster Cost Benchmark' },
  handicrafts: { minFactor: 0.80, maxFactor: 0.96, source: 'Artisan Guild Fair-Trade Index' },
  home: { minFactor: 0.78, maxFactor: 0.95, source: 'Local Retail Benchmark' },
  specialty: { minFactor: 0.80, maxFactor: 0.95, source: 'Regional Cooperative Benchmark' },
};

/**
 * RAG (Retrieval-Augmented Generation) Pricing Advisory Service.
 * 1. Retrieval: Fetches recent accepted offers (90d) + category mandi benchmarks.
 * 2. Augmentation: Computes grounded statistics & bulk quantity norms.
 * 3. Generation: Produces role-aware advisory output with deterministic guardrails.
 */
async function suggestPrice(user, { productId, quantity, lang = 'en', buyerOfferPaise = null }) {
  const isSeller = user.role === 'seller';
  const query = Product.findOne({ _id: productId, isActive: true });
  if (isSeller) {
    query.select('+floorPricePaise');
  }
  const product = await query;
  if (!product) {
    throw new AppError('Product not found or inactive', 404);
  }

  // 1. Retrieval: Accepted offers in last 90 days for this product
  const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
  const recentAcceptedOffers = await Offer.find({
    productId: product._id,
    status: 'accepted',
    createdAt: { $gte: ninetyDaysAgo },
  })
    .select('unitPricePaise quantity')
    .limit(50)
    .lean();

  const sampleSize = recentAcceptedOffers.length;
  const base = product.basePricePaise;
  const lowballMin = Math.floor(base * 0.5);

  // Bulk discount norm: 3% for >= 5x MOQ, 6% for >= 10x MOQ
  const moqRatio = quantity / Math.max(1, product.minOrderQty);
  const bulkDiscount = moqRatio >= 10 ? 0.06 : moqRatio >= 5 ? 0.03 : 0;

  let rangeMinPaise;
  let rangeMaxPaise;
  let suggestedUnitPricePaise;
  let confidence;
  let basis;
  let reasoning;

  if (sampleSize >= 5) {
    const prices = recentAcceptedOffers.map((o) => o.unitPricePaise).sort((a, b) => a - b);
    const mid = Math.floor(prices.length / 2);
    const median = prices[mid];
    rangeMinPaise = Math.max(lowballMin, Math.round(prices[0] * (1 - bulkDiscount)));
    rangeMaxPaise = Math.min(base, Math.round(prices[prices.length - 1] * (1 - bulkDiscount)));
    suggestedUnitPricePaise = Math.max(rangeMinPaise, Math.min(rangeMaxPaise, Math.round(median * (1 - bulkDiscount))));
    confidence = 0.88;
    basis = 'platform_history';
    reasoning = `Grounded on ${sampleSize} recent accepted deals for ${product.name} with ${Math.round(bulkDiscount * 100)}% bulk adjustment.`;
  } else {
    const mandi = MANDI_REFERENCE_CORPUS[product.category] || MANDI_REFERENCE_CORPUS.home;
    rangeMinPaise = Math.max(lowballMin, Math.round(base * (mandi.minFactor - bulkDiscount)));
    rangeMaxPaise = Math.min(base, Math.round(base * (mandi.maxFactor - bulkDiscount)));
    suggestedUnitPricePaise = Math.round((rangeMinPaise + rangeMaxPaise) / 2);
    confidence = 0.72;
    basis = 'market_evidence';
    reasoning = `Grounded on ${mandi.source} for ${product.category} (${quantity} ${product.unit} requested).`;
  }

  // Seller-only floor guardrail (NEVER exposed to buyers)
  let recommendedCounterPaise = null;
  if (isSeller && String(product.sellerId) === String(user._id) && product.floorPricePaise) {
    rangeMinPaise = Math.max(rangeMinPaise, product.floorPricePaise);
    suggestedUnitPricePaise = Math.max(suggestedUnitPricePaise, product.floorPricePaise);
    if (buyerOfferPaise && buyerOfferPaise < product.floorPricePaise) {
      recommendedCounterPaise = Math.max(product.floorPricePaise, suggestedUnitPricePaise);
    }
    reasoning += ' Adjusted to respect your private floor price.';
  }

  if (lang === 'ta') {
    reasoning = `${product.name}: ${quantity} ${product.unit} அளவிற்கு பரிந்துரைக்கப்பட்ட நியாயமான விலை ₹${(rangeMinPaise / 100).toFixed(0)}–₹${(rangeMaxPaise / 100).toFixed(0)}.`;
  } else if (lang === 'hi') {
    reasoning = `${product.name}: ${quantity} ${product.unit} के लिए अनुमानित उचित मूल्य ₹${(rangeMinPaise / 100).toFixed(0)}–₹${(rangeMaxPaise / 100).toFixed(0)} है।`;
  }

  const response = {
    productId: String(product._id),
    role: user.role,
    lang,
    suggestedUnitPricePaise,
    rangeMinPaise,
    rangeMaxPaise,
    confidence,
    basis,
    sampleSize,
    reasoning,
    disclaimer: 'Illustrative AI advisory estimate — non-binding. AI never executes or accepts offers.',
  };

  if (isSeller && recommendedCounterPaise !== null) {
    response.recommendedCounterPaise = recommendedCounterPaise;
  }

  return response;
}

module.exports = {
  suggestPrice,
};
