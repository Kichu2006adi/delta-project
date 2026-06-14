const express=require('express');
const router=express.Router({mergeParams:true})
const ExpressError=require('../utils/ExpressError');
const Review=require('../models/review');
const Listing=require('../models/listing');
const {validateReview,isLoggedIn,isReviewAuthor}=require('../middleware')

const reviewController=require('../controllers/review');

// Delete Review 
router.delete('/:reviewId',isLoggedIn,isReviewAuthor,reviewController.destroyRoute);
router.post('/',isLoggedIn,validateReview,reviewController.createReview);

module.exports=router