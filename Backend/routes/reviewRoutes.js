import express from "express";
import {
  addReview,
  getReviewsByCompany,
} from "./../controllers/reviewController.js";

const router = express.Router();

router.post("/add", addReview);
router.get("/:id", getReviewsByCompany);

export default router;
