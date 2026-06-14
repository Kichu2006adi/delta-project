const Review=require('../models/review');
const Listing=require('../models/listing');

module.exports.createReview=async(req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id)
    let newReview=new Review(req.body.reviews)
    newReview.author=req.user._id;
    listing.reviews.push(newReview)
    await listing.save()
    await newReview.save()
    req.flash('success','New Review Created!');
    res.redirect(`/listings/${id}`)
}
module.exports.destroyRoute=async(req,res)=>{
    let {id,reviewId}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}})
    await Review.findByIdAndDelete(reviewId);
    req.flash('success','Review Deleted!');
    res.redirect(`/listings/${id}`)
}

