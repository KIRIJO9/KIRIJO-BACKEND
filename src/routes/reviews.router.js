import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
    updateReview,
    deleteReview,
    getAllReviews,
    moderateReview
} from "../controllers/review.controller.js";

const router = express.Router();


router.use(authMiddleware); 

// Update/delete own review
router.put("/:reviewId", updateReview);
router.delete("/:reviewId", deleteReview);

// Admin routes
router.get("/", getAllReviews);
router.put("/:reviewId/status", moderateReview);

export default router;