import {Address} from '../../models/identity/address.model.js';

export const addAddress = async (req, res) => {
    try {
        const { label, city, province, is_default } = req.body;
        const user_id = req.user.id;
        if (is_default) {
            await Address.updateMany({ user_id }, { is_default: false });
        }
        const newAddress = new Address({ user_id, label, city, province, is_default });
        await newAddress.save();
        res.status(201).json({ message: "Address added successfully", address: newAddress });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAddresses = async (req, res) => {
    try {
        const user_id = req.user.id;
        const addresses = await Address.find({ user_id });
        res.json(addresses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateAddress = async (req, res) => {
    try {
        const { label, city, province, is_default } = req.body;
        const user_id = req.user.id;
        const address = await Address.findOne({ _id: req.params.id, user_id });
        if (!address) {
            return res.status(404).json({ message: "Address not found" });
        }
        if (is_default) {
            await Address.updateMany({ user_id }, { is_default: false });
        }
        address.label = label || address.label;
        address.city = city || address.city;
        address.province = province || address.province;
        address.is_default = is_default !== undefined ? is_default : address.is_default;
        await address.save();
        res.json({ message: "Address updated successfully", address });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteAddress = async (req, res) => {
    try {
        const user_id = req.user.id;
        const address = await Address.findOne({ _id: req.params.id, user_id });
        if (!address) {
            return res.status(404).json({ message: "Address not found" });
        }
        await address.remove();
        res.json({ message: "Address deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
