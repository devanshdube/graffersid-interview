import Review from "../models/Review.js";

export const addReview = async (req, res) => {
  try {
    const newReview = await Review.create(req.body);
    res.json({ success: true, data: newReview });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getReviewsByCompany = async (req, res) => {
  try {
    const reviews = await Review.find({ companyId: req.params.id });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
