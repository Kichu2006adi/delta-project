const User=require('../models/user');

module.exports.renderSignupForm=(req,res)=>{
    res.render('users/signup.ejs');
};
module.exports.signup=async(req,res)=>{
    try{
        let {email,username,password}=req.body;
        const newUser=new User({
            email:email,
            username:username
        })
        let registeredUser=await User.register(newUser,password);
        req.login(registeredUser,(err)=>{
            if(err){
                next(err);
            }
            req.flash('success','Welcome to Wanderlust');
            res.redirect('/listings')
        })
    }catch(err){
        req.flash('error',err.message);
        res.redirect('/signup')
    }
};
module.exports.renderLoginForm=(req,res)=>{
    res.render('users/login.ejs')
}
module.exports.login=(req,res)=>{
        req.flash('success','Welcome to Wanderlust');
        let redirect=res.locals.redirectUrl || '/listings';

        res.redirect(redirect);
}
module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        req.flash('success','Successfully logged out!')
        res.redirect('/listings')
    })
}