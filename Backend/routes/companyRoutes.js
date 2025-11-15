import express from "express";
import {
  addCompany,
  getCompanies,
  getCompanyDetails,
} from "./../controllers/companyController.js";

const router = express.Router();

router.post("/add", addCompany);
router.get("/list", getCompanies);
router.get("/:id", getCompanyDetails);

export default router;
