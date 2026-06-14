const Listing=require('../models/listing');
const maptilerClient = require("@maptiler/client");
maptilerClient.config.apiKey = process.env.MAP_TOKEN;

module.exports.index=async(req,res)=>{
    let allListings=await Listing.find();
    res.render('listings/index.ejs',{allListings});
}
module.exports.renderNewForm=(req,res)=>{
    res.render('listings/new.ejs');
}
module.exports.showListng=async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id).populate({path:'reviews',populate:{path:'author'}}).populate('owner');
    if(!listing){
        req.flash('error','Listing you requested for does not exist!')
        res.redirect('/listings')
    }else{
        res.render('listings/show.ejs',{listing});
    }
}
module.exports.createListing=async(req,res)=>{
    const response = await maptilerClient.geocoding.forward(
    `${req.body.listing.location}`,
    { limit: 1 }
    );
    let url=req.file.path;
    let filename=req.file.filename;
    const newListing = new Listing(req.body.listing);
    newListing.owner=req.user._id; 
    newListing.image={url,filename};
    newListing.geometry=response.features[0].geometry;
    let savelisting=await newListing.save();
    console.log(savelisting);
    req.flash('success','New listing Created!');
    res.redirect('/listings');
}
module.exports.renderEditForm=async (req,res)=>{
    let {id}=req.params
    const listing=await Listing.findById(id); 
    if(!listing){   
        req.flash('error','Listing you requested for does not exist!');
        res.redirect('/listings')
    }
    let originalImageUrl=listing.image.url;
    originalImageUrl=originalImageUrl.replace('/upload','/upload/h_300,w_250');
    res.render('listings/edit.ejs',{listing,originalImageUrl});

}
module.exports.updateListing=async(req,res)=>{
    let url=req.file.path;
    let filename=req.file.filename;
    let {id}=req.params;
    let listing=await Listing.findByIdAndUpdate(id, req.body.listing);
    if(typeof req.file !='undefined'){
        listing.image={url,filename};
        listing.save();
    };
    req.flash('success','Listing Updated!');
    res.redirect(`/listings/${id}`)
}
module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params
    await Listing.findByIdAndDelete(id);
    req.flash('success','Listing Deleted!');
    res.redirect('/listings')
}
