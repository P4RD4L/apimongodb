var crypto = require('crypto');
var passport = require('passport');
var GoogleStrategy = require('passport-google-oauth20').Strategy;
var User = require('./db').User;

// Determine callback URL based on environment
var callbackURL = process.env.NODE_ENV === 'production'
  ? 'https://apimongodb-five.vercel.app/api/auth/callback/google'
  : 'http://localhost:3000/api/auth/callback/google';

function newSessionToken() {
  return crypto.randomBytes(32).toString('hex');
}

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: callbackURL
  },
  function(accessToken, refreshToken, profile, done) {
    // Find or create user in our database
    User.findOne({ googleId: profile.id }, function(err, user) {
      if (err) { return done(err); }

      // Sempre emite um novo token de sessão no login.
      // O access token do Google expira (~1h) e não deve ir para o browser.
      var sessionToken = newSessionToken();
      var data = {
        name: profile.displayName,
        email: profile.emails[0].value,
        picture: profile.photos[0].value,
        token: sessionToken
      };

      if (user) {
        User.updateOne({ _id: user._id }, { $set: data }, function(err) {
          if (err) { return done(err); }
          done(null, Object.assign({}, user.toObject(), data));
        });
        return;
      }

      var newUser = new User(Object.assign({ googleId: profile.id }, data));
      newUser.save(function(err) {
        if (err) { return done(err); }
        done(null, newUser);
      });
    });
  }
));

passport.serializeUser(function(user, done) {
  done(null, user._id || user.id);
});

passport.deserializeUser(function(id, done) {
  User.findById(id, function(err, user) {
    done(err, user);
  });
});

module.exports = passport;
