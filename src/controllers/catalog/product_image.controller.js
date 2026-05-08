import {productImage} from "../../models/catalog/product_image.model.js";

export const createProductImage = async (req, res) => {
    try {
        const {product_id, url, sort_order, is_primary} = req.body;
        if(!product_id || !url || sort_order === undefined) {
            return res.status(400).json({message: "Missing required fields"});
        }

        const newProductImage = new productImage({
            product_id,
            url,
            sort_order,
            is_primary: is_primary || false,
        });

        await newProductImage.save();
        res.status(201).json({message: "Product image created successfully", productImage: newProductImage});
    }catch (error) {
        res.status(500).json({message: error.message});
    }
}

export const getProductImageById = async (req, res) => {
    try {
        const productImage = await productImage.findById(req.params.id);
        if(!productImage) {
            return res.status(404).json({message: "Product image not found"});
        }
        res.json(productImage);
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const updateProductImage = async (req, res) => {
    try {
        const {url, sort_order, is_primary} = req.body;
        const productImage = await productImage.findById(req.params.id);
        if(!productImage) {
            return res.status(404).json({message: "Product image not found"});
        }
        if(url) productImage.url = url;
        if(sort_order !== undefined) productImage.sort_order = sort_order;
        if(is_primary !== undefined) productImage.is_primary = is_primary;
        await productImage.save();
        res.json({message: "Product image updated successfully", productImage});
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const deleteProductImage = async (req, res) => {
    try {
        const productImage = await productImage.findById(req.params.id);
        if(!productImage) {
            return res.status(404).json({message: "Product image not found"});
        }
        await productImage.findByIdAndDelete(req.params.id);
        res.json({message: "Product image deleted successfully"});
    }  catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const getProductImagesByProductId = async (req, res) => {
    try {
        const productImages = await productImage.find({product_id: req.params.productId});
        res.json(productImages);
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};