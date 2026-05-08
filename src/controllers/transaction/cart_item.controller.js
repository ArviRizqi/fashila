import {CartItem} from '../../models/transaction/cart_item.model.js';

export const addToCart = async (req, res) => {
    try {
        const {cart_id, variant_id, quantity} = req.body;
        const cartItem = new CartItem({cart_id, variant_id, quantity});
        await cartItem.save();
        res.status(201).json(cartItem);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const updateCartItem = async (req, res) => {
    try {
        const {id} = req.params;
        const {quantity} = req.body;
        const cartItem = await CartItem.findByIdAndUpdate(id, {quantity}, {new: true});
        if (!cartItem) {
            return res.status(404).json({error: "Cart item not found"});
        }
        res.json(cartItem);
    }
    catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const removeFromCart = async (req, res) => {
    try {
        const {id} = req.params;
        const cartItem = await CartItem.findByIdAndDelete(id);
        if (!cartItem) {
            return res.status(404).json({error: "Cart item not found"});
        }
        res.json({message: "Cart item removed"});
    }
    catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getCartItems = async (req, res) => {
    try {
        const {cart_id} = req.params;
        const cartItems = await CartItem.find({cart_id}).populate("variant_id");
        res.json(cartItems);
    }   catch (error) {
        res.status(400).json({error: error.message});
    }
};

