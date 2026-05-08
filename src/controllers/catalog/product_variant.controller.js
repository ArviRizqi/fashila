import  {productVariant} from "../../models/catalog/product_variant.model.js";

export const createProductVariant = async (req, res) => {
    try {
        const {product_id, sku, attributes, price, stock} = req.body;
        if(!product_id || !sku || !attributes || price === undefined || stock === undefined) {
            return res.status(400).json({message: "Missing required fields"});
        }
        
        const newProductVariant = new productVariant({
            product_id,
            sku,
            attributes,
            price,
            stock,
        });

        await newProductVariant.save();
        res.status(201).json({message: "Product variant created successfully", productVariant: newProductVariant});
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const getProductVariantById = async (req, res) => {
    try {
        const productVariant = await productVariant.findById(req.params.id);
        if(!productVariant) {
            return res.status(404).json({message: "Product variant not found"});
        }

        res.json(productVariant);
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const updateProductVariant = async (req, res) => {
    try {
        const {sku, attributes, price, stock} = req.body;
        const productVariant = await productVariant.findById(req.params.id);
        if(!productVariant) {
            return res.status(404).json({message: "Product variant not found"});
        }
        if(sku) productVariant.sku = sku;
        if(attributes) productVariant.attributes = attributes;
        if(price !== undefined) productVariant.price = price;
        if(stock !== undefined) productVariant.stock = stock;
        await productVariant.save();
        res.json({message: "Product variant updated successfully", productVariant});
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const deleteProductVariant = async (req, res) => {
    try {
        const productVariant = await productVariant.findById(req.params.id);
        if(!productVariant) {
            return res.status(404).json({message: "Product variant not found"});
        }
        await productVariant.findByIdAndDelete(req.params.id);
        res.json({message: "Product variant deleted successfully"});
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const getProductVariantsByProductId = async (req, res) => {
    try {
        const productVariants = await productVariant.find({product_id: req.params.productId});
        res.json(productVariants);
    }catch (error) {
        res.status(500).json({message: error.message});
    }
};
