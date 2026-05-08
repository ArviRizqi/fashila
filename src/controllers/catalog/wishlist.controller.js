import {Wishlist} from "../../models/catalog/wishlist.model.js";

export const addToWishlist = async (req, res) => {
    try {
        const {product_id} = req.body;
        if(!product_id) {
            return res.status(400).json({message: "Product ID is required"});
        }
        const existingWishlistItem = await Wishlist.findOne({user_id: req.user.id, product_id});
        if(existingWishlistItem) {
            return res.status(400).json({message: "Product already in wishlist"});
        }
        const newWishlistItem = new Wishlist({
            user_id: req.user.id,
            product_id,
        });
        await newWishlistItem.save();
        res.status(201).json({message: "Product added to wishlist", wishlistItem: newWishlistItem});
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const getWishlist = async (req, res) => {
    try {
        const wishlistItems = await Wishlist.find({user_id: req.user.id});
        res.json(wishlistItems);
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const removeFromWishlist = async (req, res) => {
    try {
        const wishlistItem = await Wishlist.findOne({user_id: req.user.id, product_id: req.params.productId});
        if(!wishlistItem) {
            return res.status(404).json({message: "Product not found in wishlist"});
        }   
        await Wishlist.findByIdAndDelete(wishlistItem._id);
        res.json({message: "Product removed from wishlist"});
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

