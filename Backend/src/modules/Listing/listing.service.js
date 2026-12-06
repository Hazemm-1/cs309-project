import * as dbService from "../../DB/db.service.js";
import { ListingModel } from "../../DB/Models/Listing.model.js";
import { CategoryModel } from "../../DB/Models/Category.model.js";

const validateImages = (images) => {
  if (
    !Array.isArray(images) ||
    images.length < 1 ||
    images.length > 5 ||
    images.some((image) => {
      if (typeof image !== "string") return true;

      try {
        const url = new URL(image);
        return url.protocol !== "http:" && url.protocol !== "https:";
      } catch {
        return true;
      }
    })
  ) {
    throw new Error("Provide between 1 and 5 valid HTTP or HTTPS image URLs", {
      cause: 400
    });
  }
};

// 1. Create Listing
export const createListing = async ({
  userId,
  userRole,
  title,
  description,
  categoryId,
  price,
  condition,
  images
}) => {

  if (userRole !== "student") {
    throw new Error("Only students can create listings", { cause: 403 });
  }

  if (
    typeof categoryId !== "string" ||
    !/^[a-f\d]{24}$/i.test(categoryId)
  ) {
    throw new Error("categoryId must be a valid MongoDB ObjectId", {
      cause: 400
    });
  }

  validateImages(images);

  const checkCategoryExist = await dbService.findOne({
    model: CategoryModel,
    filter: {
      _id: categoryId,
      isActive: true
    }
  });

  if (!checkCategoryExist) {
    throw new Error("Category not found or inactive", { cause: 404 });
  }

  const listing = await ListingModel.create({
    sellerId: userId,
    title,
    description,
    categoryId,
    price,
    condition,
    images
  });

  return listing;
};


// 2. Get All Listings

// 2. Get All Listings With Pagination
export const getAllListings = async ({
  categoryId,
  condition,
  search,
  minPrice,
  maxPrice,
  page = 1,
  limit = 10,
  sort = "newest",
  sellerId
} = {}) => {

  // ==========================================
  // Pagination Validation
  // ==========================================

  const pageNumber = Number(page);
  const requestedLimit = Number(limit);

  if (!Number.isSafeInteger(pageNumber) || pageNumber < 1) {
    throw new Error("Page must be a positive integer", {
      cause: 400
    });
  }

  if (
    !Number.isSafeInteger(requestedLimit) ||
    requestedLimit < 1
  ) {
    throw new Error("Limit must be a positive integer", {
      cause: 400
    });
  }

  // Maximum 10 listings per request
  const pageSize = Math.min(requestedLimit, 10);

  const skip = (pageNumber - 1) * pageSize;

  // ==========================================
  // Sorting Validation
  // ==========================================

  const sortOptions = {
    newest: { createdAt: -1 },
    low: { price: 1, createdAt: -1 },
    high: { price: -1, createdAt: -1 }
  };

  if (!Object.hasOwn(sortOptions, sort)) {
    throw new Error("Unsupported sort option", {
      cause: 400
    });
  }

  // ==========================================
  // Build Filter
  // ==========================================

  const filter = {
    status: "active"
  };

  if (categoryId) {
    filter.categoryId = categoryId;
  }

  if (condition) {
    filter.condition = condition;
  }

  // Only return listings belonging to the
  // authenticated user when mine=true is requested.
  if (sellerId) {
    filter.sellerId = sellerId;
  }

  // ==========================================
  // Search
  // ==========================================

  if (search?.trim()) {
    const normalizedSearch = search.trim();

    if (normalizedSearch.length < 2) {
      throw new Error(
        "Search must contain at least 2 characters",
        { cause: 400 }
      );
    }

    const escapedSearch = normalizedSearch.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const containsSearch = {
      $regex: escapedSearch,
      $options: "i"
    };

    filter.$or = [
      { title: containsSearch },
      { description: containsSearch }
    ];
  }

  // ==========================================
  // Price Filter
  // ==========================================

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};

    if (minPrice !== undefined && minPrice !== "") {
      const min = Number(minPrice);

      if (!Number.isFinite(min) || min < 0) {
        throw new Error("Invalid minimum price", {
          cause: 400
        });
      }

      filter.price.$gte = min;
    }

    if (maxPrice !== undefined && maxPrice !== "") {
      const max = Number(maxPrice);

      if (!Number.isFinite(max) || max < 0) {
        throw new Error("Invalid maximum price", {
          cause: 400
        });
      }

      filter.price.$lte = max;
    }

    if (
      filter.price.$gte !== undefined &&
      filter.price.$lte !== undefined &&
      filter.price.$gte > filter.price.$lte
    ) {
      throw new Error(
        "Minimum price cannot exceed maximum price",
        { cause: 400 }
      );
    }
  }

  // ==========================================
  // Fetch Listings + Total Count
  // ==========================================

  const [listings, total] = await Promise.all([
    ListingModel.find(filter)
      .sort(sortOptions[sort])
      .skip(skip)
      .limit(pageSize),

    ListingModel.countDocuments(filter)
  ]);

  // ==========================================
  // Pagination Metadata
  // ==========================================

  const totalPages = Math.ceil(total / pageSize);

  return {
    listings,

    pagination: {
      page: pageNumber,
      limit: pageSize,
      total,
      totalPages,

      hasNextPage: pageNumber < totalPages,

      hasPrevPage: pageNumber > 1 && total > 0
    }
  };
};



// 3. Get Listing By ID
export const getListingById = async ({ listingId }) => {

  const listing = await dbService.findOne({
    model: ListingModel,
    filter: {
      _id: listingId,
      status: { $ne: "archived" }
    }
  });

  if (!listing) {
    throw new Error("Listing not found", { cause: 404 });
  }

  return listing;
};


// 4. Update Listing
export const updateListing = async ({
  listingId,
  userId,
  title,
  description,
  categoryId,
  price,
  condition,
  images
}) => {

  const listing = await dbService.findOne({
    model: ListingModel,
    filter: {
      _id: listingId,
      sellerId: userId,
      status: "active"
    }
  });

  if (!listing) {
    throw new Error("Listing not found or you are not the owner", {
      cause: 404
    });
  }

  const updateData = {};

  if (title !== undefined) {
    updateData.title = title;
  }

  if (description !== undefined) {
    updateData.description = description;
  }

  if (categoryId !== undefined) {

    const checkCategoryExist = await dbService.findOne({
      model: CategoryModel,
      filter: {
        _id: categoryId,
        isActive: true
      }
    });

    if (!checkCategoryExist) {
      throw new Error("Category not found or inactive", { cause: 404 });
    }

    updateData.categoryId = categoryId;
  }

  if (price !== undefined) {
    updateData.price = price;
  }

  if (condition !== undefined) {
    updateData.condition = condition;
  }

  if (images !== undefined) {
    validateImages(images);
    updateData.images = images;
  }

  if (Object.keys(updateData).length === 0) {
    throw new Error("No data provided for update", { cause: 400 });
  }

  const updatedListing = await dbService.findByIdAndUpdate({
    model: ListingModel,
    id: listingId,
    data: updateData
  });

  return updatedListing;
};


// 5. Delete Listing (Soft Delete)
export const deleteListing = async ({ listingId, userId }) => {

  const listing = await dbService.findOne({
    model: ListingModel,
    filter: {
      _id: listingId,
      sellerId: userId,
      status: "active"
    }
  });

  if (!listing) {
    throw new Error("Listing not found or you are not the owner", {
      cause: 404
    });
  }

  const deletedListing = await dbService.findByIdAndUpdate({
    model: ListingModel,
    id: listingId,
    data: {
      status: "archived"
    }
  });

  return deletedListing;
};