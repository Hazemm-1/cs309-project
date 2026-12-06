
import { Router } from "express";

import * as listingController from "./listing.controller.js";

import {
  validateCreateListing,
  validateUpdateListing,
} from "./listing.validation.js";

import {
  protect,
  authorization,
} from "../../utils/security/token.security.js";

import {
  listingImagesUpload,
} from "../../utils/listingImageUpload.js";

const router = Router();
router.post(
  "/images",
  protect,
  authorization("student"),
  listingImagesUpload,
  listingController.uploadListingImages
);
// Upload Listing Images
router.post(
  "/images",
  protect,
  authorization("student"),
  listingImagesUpload,
  listingController.uploadListingImages
);

// Create Listing
router.post(
  "/",
  protect,
  validateCreateListing,
  listingController.createListing
);

// Get All Listings
router.get(
  "/",
  protect,
  listingController.getAllListings
);

// Get Listing By ID
router.get(
  "/:listingId",
  protect,
  listingController.getListingById
);

// Update Listing
router.patch(
  "/:listingId",
  protect,
  validateUpdateListing,
  listingController.updateListing
);

// Delete Listing
router.delete(
  "/:listingId",
  protect,
  listingController.deleteListing
);

export default router;
