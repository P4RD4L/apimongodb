var passport = require('passport');
var GoogleStrategy = require('passport-google-oauth20').Strategy;

// User model and db connection are accessed through the db module
// We'll use a simple approach with the User model

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/api/auth/callback/google'
  },
  function(accessToken, refreshToken, profile, done) {
    // Find or create user in our database
    User.findOne({ googleId: profile.id }, function(err, user) {
      if (err) { return done(err); }

      if (user) {
        return done(null, user);
      }

      // Create new user
      var newUser = new User({
        googleId: profile.id,
        name: profile.displayName,
        email: profile.emails[0].value,
        picture: profile.photos[0].value,
        token: accessToken
      });

      newUser.save(function(err) {
        if (err) { return done(err); }
        done(null, newUser);
      });
    });
  }
));

passport.serializeUser(function(user, done) {
  done(null, user.id);
});

passport.deserializeUser(function(id, done) {
  User.findById(id, function(err, user) {
    done(err, user);
  });
});

module.exports = passport;