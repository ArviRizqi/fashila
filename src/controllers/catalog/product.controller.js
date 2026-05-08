import {Product} from "../../models/catalog/product.model.js";

export const createProduct = async (req, res) => {
    try {
        const {name, description, category_id} = req.body;
        if(!name || !description || !category_id) {
            return res.status(400).json({message: "Missing required fields"});
        }
        const newProduct = new Product({
            name,
            description,
            category_id,
            seller_id: req.user.id,
        });
        await newProduct.save();
        res.status(201).json({message: "Product created successfully", product: newProduct});
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if(!product) {
            return res.status(404).json({message: "Product not found"});
        }
        res.json(product);
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const updateProduct = async (req, res) => {
    try {
        const {name, description, category_id} = req.body;
        const product = await Product.findById(req.params.id);
        if(!product) {
            return res.status(404).json({message: "Product not found"});
        }
        if(name) product.name = name;
        if(description) product.description = description;
        if(category_id) product.category_id = category_id;
        await product.save();
        res.json({message: "Product updated successfully", product});
    }catch (error) {
        res.status(500).json({message: error.message});
    } 
};

export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);  
        if(!product) {
            return res.status(404).json({message: "Product not found"});
        }
        await Product.findByIdAndDelete(req.params.id);
        res.json({message: "Product deleted successfully"});
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const getProductsByCategoryId = async (req, res) => {
    try {
        const products = await Product.find({category_id: req.params.categoryId});
        res.json(products);
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const getProductsBySellerId = async (req, res) => {
    try {
        const products = await Product.find({seller_id: req.params.sellerId});
        res.json(products);
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const getProductsByName = async (req, res) => {
    try {
        const products = await Product.find({name: {$regex: req.query.name, $options: "i"}});
        res.json(products);
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};