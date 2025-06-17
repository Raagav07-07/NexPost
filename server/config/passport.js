const passport = require('passport');
const TwitterStrategy = require('passport-twitter').Strategy;
const User = require('../models/User');
passport.use(new TwitterStrategy({
    consumerKey: "hv8Jskj7NZweNwsOLm96EEAUd",
    consumerSecret:"lnE1TZTMTBQd8FJVWe8pzRLQDIWwqbq0S649mg5hQGt5QAyvsv",
    callbackURL: "http://localhost:8000/auth/twitter/callback",
    includeEmail: true
  },
  async (token, tokenSecret, profile, done) => {
    try {
      let user = null;
       
          user = await User.findOne({ 'twitter.twitterId': profile.id });
        
      if (!user) {
  user = new User({ 
    twitter: {
      twitterId: profile.id,
      username: profile.username,
      token,
      tokenSecret
    }
  });
} 
else {
        user.twitter.token = token;
        user.twitter.tokenSecret = tokenSecret;
        user.twitter.username = profile.username;
      }
      await user.save();
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }
));

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});
module.exports = passport;
