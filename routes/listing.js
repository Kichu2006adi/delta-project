const express=require('express');
const router=express.Router();
const Listing=require('../models/listing');
const ExpressError=require('../utils/ExpressError');
const {isLoggedIn,isOwner,validateListing}=require('../middleware.js');

const listingcontroller=require('../controllers/listing.js');

const multer  = require('multer');
const {storage}=require('../cloudConfig.js');
const upload = multer({storage});

router.route('/')
    .get(listingcontroller.index)
    .post(isLoggedIn,upload.single('listing[image]'),validateListing,listingcontroller.createListing);
// Get New listing
router.get('/new',isLoggedIn,listingcontroller.renderNewForm);

router.route('/:id')
    .get(listingcontroller.showListng)
    .put(isLoggedIn,upload.single('listing[image]'),isOwner,validateListing,listingcontroller.updateListing)
    .delete(isLoggedIn,isOwner,listingcontroller.destroyListing);

// Get edited listing
router.get('/:id/edit',isLoggedIn,isOwner,listingcontroller.renderEditForm);

module.exports=router;