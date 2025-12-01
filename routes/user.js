const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const passport = require('passport');
const { saveRedirectUrl } = require('../middleware.js');
const usersController = require('../controllers/users.js');

router
    .route("/signup")
    // Render Signup Form
    .get(usersController.renderSignupForm)
    // Signup
    .post(wrapAsync(usersController.signup));

router
    .route("/login")
    // Render Login Form
    .get(usersController.renderLoginForm)
    // Login
    .post(saveRedirectUrl, passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }), wrapAsync(usersController.login));

// Logout
router.get("/logout", usersController.logout);

module.exports = router;