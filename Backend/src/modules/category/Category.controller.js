
import {
  asyncHandler,
  succsesfulResopnse,
} from "../../utils/respons.js";

import * as categoryService from "./category.service.js";

// ============================================
// Build Uploaded Image URL
// ============================================

const getUploadedImageUrl = (req) => {
  if (!req.file) return undefined;

  const baseUrl = (
    process.env.PUBLIC_BASE_URL ||
    `${req.protocol}://${req.get("host")}`
  ).replace(/\/+$/, "");

  return `${baseUrl}/uploads/categories/${encodeURIComponent(
    req.file.filename
  )}`;
};

// ============================================
// Create Category
// ============================================

export const createCategory = asyncHandler(
  async (req, res) => {
    const { name, description } = req.body;

    // Uploaded file takes priority over an old URL.
    const image =
      getUploadedImageUrl(req) ?? req.body.image;

    const category = await categoryService.createCategory({
      name,
      description,
      image,
    });

    return succsesfulResopnse(
      "Category created successfully",
      { category },
      res,
      201
    );
  }
);

// ============================================
// Get All Categories
// ============================================

export const getAllCategories = asyncHandler(
  async (_req, res) => {
    const categories =
      await categoryService.getAllCategories();

    return succsesfulResopnse(
      "Done",
      { categories },
      res,
      200
    );
  }
);

// ============================================
// Get Category By ID
// ============================================

export const getCategoryById = asyncHandler(
  async (req, res) => {
    const { categoryId } = req.params;

    const category =
      await categoryService.getCategoryById({
        categoryId,
      });

    return succsesfulResopnse(
      "Done",
      { category },
      res,
      200
    );
  }
);

// ============================================
// Update Category
// ============================================

export const updateCategory = asyncHandler(
  async (req, res) => {
    const { categoryId } = req.params;

    const { name, description } = req.body;

    // If no new file is uploaded, keep the old image.
    const image =
      getUploadedImageUrl(req) ?? req.body.image;

    const category =
      await categoryService.updateCategory({
        categoryId,
        name,
        description,
        image,
      });

    return succsesfulResopnse(
      "Category updated successfully",
      { category },
      res,
      200
    );
  }
);

// ============================================
// Delete Category (Soft Delete)
// ============================================

export const deleteCategory = asyncHandler(
  async (req, res) => {
    const { categoryId } = req.params;

    const category =
      await categoryService.deleteCategory({
        categoryId,
      });

    return succsesfulResopnse(
      "Category deactivated successfully",
      { category },
      res,
      200
    );
  }
);
