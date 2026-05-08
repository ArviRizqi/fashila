import {Review} from '../../models/engagement/reviews.model.js';

export const createReview = async (req, res) => {
    try {
        const {order_item_id, user_id, product_id, rating, comment} = req.body;
        const review = new Review({
            order_item_id,
            user_id,
            product_id,
            rating,
            comment,
            is_verified: false,
        });
        await review.save();
        res.status(201).json({message: "Review created successfully", review});
    } catch (error) {
        res.status(500).json({message: "Error creating review", error: error.message});
    }
};

export const getReviewsForProduct = async (req, res) => {
    try {
        const {product_id} = req.params;
        const reviews = await Review.find({product_id}).populate("user_id", "name");
        res.status(200).json({reviews});
    } catch (error) {
        res.status(500).json({message: "Error fetching reviews", error: error.message});
    }
};

export const verifyReview = async (req, res) => {
    try {
        const {review_id} = req.params;
        const review = await Review.findById(review_id);
        if (!review) {
            return res.status(404).json({message: "Review not found"});
        }
        review.is_verified = true;
        await review.save();
        res.status(200).json({message: "Review verified successfully", review});
    } catch (error) {
        res.status(500).json({message: "Error verifying review", error: error.message});
    }
};

export const deleteReview = async (req, res) => {
    try {
        const {review_id} = req.params;
        const review = await Review.findByIdAndDelete(review_id);
        if (!review) {
            return res.status(404).json({message: "Review not found"});
        }
        res.status(200).json({message: "Review deleted successfully"});
    } catch (error) {
        res.status(500).json({message: "Error deleting review", error: error.message});
    }
};

export const getReviewsByUser = async (req, res) => {
    try {
        const {user_id} = req.params;
        const reviews = await Review.find({user_id}).populate("product_id", "name");
        res.status(200).json({reviews});
    } catch (error) {
        res.status(500).json({message: "Error fetching reviews", error: error.message});
    }
};