const User = require('../models/user');

// Render Signup Controller
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

// Signup Controller
module.exports.signup = async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            // If no errors are thrown by the login function, redirect to homepage
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect("/listings");
        });
    } catch (error) {
        req.flash("error", error.message);
        res.redirect("/signup");
    }
};

// Render Login Controller
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

// Login Controller
module.exports.login = async (req, res) => {
    req.flash("success", "Welcome to Wanderlust!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

// Logout Controller
module.exports.logout = (req, res) => {
    req.logOut((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "Logged out successfully!");
        res.redirect('/listings');
    });
};