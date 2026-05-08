import {Category} from '../../models/catalog/categories.model.js';


// Controller function to create a new category
export const createCategory = async (req, res) => {
    try {
        const {name, slug, depth} = req.body;

        if(!name || !slug || depth === undefined) {
            return res.status(400).json({message: "All fields are required"});
        }

        const existingCategory = await Category.findOne({slug});
        if(existingCategory) {
            return res.status(400).json({message: "Category with this slug already exists"});
        }

        const newCategory = new Category({
            name,
            slug,
            depth,
        });

        await newCategory.save();
        res.status(201).json({message: "Category created successfully", category: newCategory});
    } catch (error) {
        res.status(500).json({message: error.message});
    }

};


// Controller functions for category operations
export const getCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        res.json(categories);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(404).json({message: "Category not found"});
        }
        res.json(category);
    }
    catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const updateCategory = async (req, res) => {
    try {
        const {name, slug, depth} = req.body;
        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(404).json({message: "Category not found"});
        }   
        if(name) category.name = name;
        if(slug) category.slug = slug;
        if(depth !== undefined) category.depth = depth;
        await category.save();
        res.json({message: "Category updated successfully", category});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

export const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);    
        if (!category) {
            return res.status(404).json({message: "Category not found"});
        }
        await category.remove();
        res.json({message: "Category deleted successfully"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};