const express = require("express");
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const { isLoggedIn, isOwner, validateListing } = require('../middleware.js');
const listingController = require('../controllers/listings.js');
const multer = require('multer');
const {storage} = require('../cloudConfig.js');
const upload = multer({ storage });


router
    .route("/")
    // Listing Route
    .get(wrapAsync(listingController.index))
    // Create Route - To add Listing to DB
    .post(isLoggedIn, upload.single('listing[image]'), validateListing, wrapAsync(listingController.createListing));

// New Route - To create a new listing
router.get("/new", isLoggedIn, listingController.renderNewForm);

router
    .route("/:id")
    // Show Route - Give Details of specific id
    .get(wrapAsync(listingController.showLisitng))
    // Update Route
    .put(isLoggedIn, isOwner, upload.single('listing[image]'), validateListing, wrapAsync(listingController.updateListing))
    // Destroy Route
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

// Edit Route - 
router.get("/:id/edit",isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;