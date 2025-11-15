import Company from "./../models/Company.js";
import Review from "./../models/Review.js";

export const addCompany = async (req, res) => {
  try {
    const newCompany = await Company.create(req.body);
    res.json({ success: true, data: newCompany });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getCompanies = async (req, res) => {
  try {
    let { search = "", city = "", sort = "name" } = req.query;

    let filter = {};

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    if (city) {
      filter.city = city;
    }

    let sortOption = {};

    if (sort === "name") sortOption.name = 1;
    if (sort === "rating") sortOption.avgRating = -1;
    if (sort === "date") sortOption.createdAt = -1;

    let companies = await Company.find(filter).sort(sortOption);

    const result = await Promise.all(
      companies.map(async (company) => {
        const reviews = await Review.find({ companyId: company._id });

        const avgRating =
          reviews.length > 0
            ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
            : 0;

        return {
          ...company._doc,
          totalReviews: reviews.length,
          avgRating: +avgRating.toFixed(1),
        };
      })
    );

    const cityList = await Company.distinct("city");

    res.json({
      success: true,
      data: result,
      cities: cityList.sort(),
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getCompanyDetails = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    res.json(company);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
