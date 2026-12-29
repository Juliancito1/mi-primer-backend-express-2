import Router from "express";
import {
  createCategory,
  deleteCategoryById,
  getCategories,
  updateCategory,
} from "../controllers/category.controllers.js";
import { authenticate } from "../middlewares/authenticate.js";
import { isAdmin } from "../middlewares/isAdmin.js";

const router = Router();

router.get("/", getCategories);
router.post("/createCategory", authenticate, isAdmin, createCategory);
router.put("/:id", authenticate, isAdmin, updateCategory);
router.delete("/:id", authenticate, isAdmin, deleteCategoryById);

export default router;
