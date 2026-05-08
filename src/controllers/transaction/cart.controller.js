import {Cart} from '../../models/transaction/carts.model.js';

export const createCart = async (req, res) => {
    try {
        const {user_id, expires_at} = req.body;
        const cart = new Cart({user_id, expires_at});
        await cart.save();
        res.status(201).json(cart);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getCart = async (req, res) => {
    try {
        const {id} = req.params;
        const cart = await Cart.findById(id);
        if (!cart) {
            return res.status(404).json({error: "Cart not found"});
        }
        res.json(cart);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const deleteCart = async (req, res) => {
    try {
        const {id} = req.params;
        const cart = await Cart.findByIdAndDelete(id);
        if (!cart) {
            return res.status(404).json({error: "Cart not found"});
        }
        res.json({message: "Cart deleted"});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const updateCart = async (req, res) => {
    try {
        const {id} = req.params;
        const {expires_at} = req.body;
        const cart = await Cart.findByIdAndUpdate(id, {expires_at}, {new: true});
        if (!cart) {
            return res.status(404).json({error: "Cart not found"});
        }
        res.json(cart);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

