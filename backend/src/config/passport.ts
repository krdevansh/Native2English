import { Request } from 'express';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import User from '../models/User';

const googleClientId = process.env.GOOGLE_CLIENT_ID || '';
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET || '';

const isGoogleConfigured =
  googleClientId.length > 0 &&
  googleClientSecret.length > 0 &&
  !googleClientId.includes('your_');

if (isGoogleConfigured) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: googleClientId,
        clientSecret: googleClientSecret,
        callbackURL: process.env.GOOGLE_CALLBACK_URL!,
        passReqToCallback: true,
      },
      async (_req: Request, _accessToken: string, _refreshToken: string, profile: any, done: any) => {
        try {
          let user = await User.findOne({ googleId: profile.id });

          if (!user) {
            const existingUser = await User.findOne({ email: profile.emails?.[0]?.value });
            if (existingUser) {
              existingUser.googleId = profile.id;
              existingUser.authProvider = 'google';
              existingUser.avatar = profile.photos?.[0]?.value || existingUser.avatar;
              await existingUser.save();
              return done(null, existingUser);
            }

            user = await User.create({
              name: profile.displayName,
              email: profile.emails?.[0]?.value,
              googleId: profile.id,
              authProvider: 'google',
              isVerified: true,
              avatar: profile.photos?.[0]?.value || '',
            });
          }

          return done(null, user);
        } catch (error) {
          return done(error as Error, undefined);
        }
      }
    )
  );
}

passport.serializeUser((user: any, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

export default passport;
