var express = require('express');
var router = express.Router();
var passport = require('passport');
var User = require('../db').User;

// Google OAuth login route
router.get('/', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google OAuth callback route
router.get('/callback/google',
  passport.authenticate('google', { failureRedirect: '/login' }),
  function(req, res) {
    // Successful authentication, redirect home
    res.redirect('/');
  }
);

// Get current user info
router.get('/me', async (req, res) => {
  try {
    if (req.headers.authorization) {
      const token = req.headers.authorization.replace('Bearer ', '');
      const user = await User.findOne({ token: token });
      if (user) {
        res.json({
          id: user._id,
          name: user.name,
          email: user.email,
          picture: user.picture
        });
      } else {
        res.status(404).json({ error: 'User not found' });
      }
    } else {
      res.status(401).json({ error: 'No token provided' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;