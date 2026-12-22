import Router from "express";
import { createCategory, deleteCategoryById, getCategories, updateCategory } from "../controllers/category.controllers.js";
import { authenticate } from "../middlewares/authenticate.js";

const router = Router();

router.get("/", getCategories);
router.post("/createCategory", authenticate, createCategory);
router.put("/:id", authenticate, updateCategory);
router.delete("/:id", authenticate, deleteCategoryById);


export default router;