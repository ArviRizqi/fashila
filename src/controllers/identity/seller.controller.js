import {Seller} from '../../models/identity/sellers.model.js';

export const createSeller = async (req, res) => {
    try {
        const { store_name } = req.body;
        const user_id = req.user.id;
        const existingSeller = await Seller.findOne({ store_name });
        if (existingSeller) {
            return res.status(400).json({ message: "Store name already exists" });
        } 
        const store_slug = store_name.toLowerCase().replace(/\s+/g, '-');
        const newSeller = new Seller({ user_id, store_name, store_slug });
        await newSeller.save();
        res.status(201).json({ message: "Seller created successfully", seller: newSeller });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getSeller = async (req, res) => {
    try {
        const seller = await Seller.findOne({ user_id: req.user.id });
        if (!seller) {
            return res.status(404).json({ message: "Seller not found" });
        }
        res.json(seller);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateSeller = async (req, res) => {
    try {
        const { store_name } = req.body;
        const seller = await Seller.findOne({ user_id: req.user.id });
        if (!seller) {
            return res.status(404).json({ message: "Seller not found" });
        }
        if (store_name && store_name !== seller.store_name) {
            const existingSeller = await Seller.findOne({ store_name });
            if (existingSeller) {
                return res.status(400).json({ message: "Store name already exists" });
            }
            seller.store_name = store_name;
            seller.store_slug = store_name.toLowerCase().replace(/\s+/g, '-');
        } else {
            seller.store_name = seller.store_name;
            seller.store_slug = seller.store_slug;
        }
        await seller.save();
        res.json({ message: "Seller updated successfully", seller });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteSeller = async (req, res) => {
    try {
        const seller = await Seller.findOne({ user_id: req.user.id });
        if (!seller) {
            return res.status(404).json({ message: "Seller not found" });
        }
        await seller.deleteOne();
        res.json({ message: "Seller deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};