import { Router } from "express";

// ── Identity ──────────────────────────────────────────────
import userRoutes           from "./identity/user.route.js";
import userProfileRoutes    from "./identity/user_profile.route.js";
import addressRoutes        from "./identity/address.route.js";
import sellerRoutes         from "./identity/seller.route.js";
import notificationRoutes   from "./identity/notification.route.js";

// ── Catalog ───────────────────────────────────────────────
import categoryRoutes       from "./catalog/category.route.js";
import productRoutes        from "./catalog/product.route.js";
import productImageRoutes   from "./catalog/product_image.route.js";
import productVariantRoutes from "./catalog/product_variant.route.js";
import wishlistRoutes       from "./catalog/wishlist.route.js";

// ── Transaction ───────────────────────────────────────────
import cartRoutes           from "./transaction/cart.route.js";
import cartItemRoutes       from "./transaction/cart_item.route.js";
import orderRoutes          from "./transaction/order.route.js";
import orderItemRoutes      from "./transaction/order_item.route.js";
import paymentRoutes        from "./transaction/payment.route.js";
import shipmentRoutes       from "./transaction/shipment.route.js";

// ── Engagement ────────────────────────────────────────────
import promotionRoutes      from "./engagement/promotion.route.js";
import orderPromotionRoutes from "./engagement/order_promotion.route.js";
import reviewRoutes         from "./engagement/review.route.js";

const router = Router();

// ── Mount routes ──────────────────────────────────────────
// Identity
router.use("/users",         userRoutes);
router.use("/profiles",      userProfileRoutes);
router.use("/addresses",     addressRoutes);
router.use("/sellers",       sellerRoutes);
router.use("/notifications", notificationRoutes);

// Catalog
router.use("/categories",       categoryRoutes);
router.use("/products",         productRoutes);
router.use("/product-images",   productImageRoutes);
router.use("/product-variants", productVariantRoutes);
router.use("/wishlist",         wishlistRoutes);

// Transaction
router.use("/carts",       cartRoutes);
router.use("/cart-items",  cartItemRoutes);
router.use("/orders",      orderRoutes);
router.use("/order-items", orderItemRoutes);
router.use("/payments",    paymentRoutes);
router.use("/shipments",   shipmentRoutes);

// Engagement
router.use("/promotions",       promotionRoutes);
router.use("/order-promotions", orderPromotionRoutes);
router.use("/reviews",          reviewRoutes);

export default router;
