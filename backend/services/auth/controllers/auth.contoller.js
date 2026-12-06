import crypto from 'node:crypto';
import User from '../models/user.model.js';
import { getAuth } from 'firebase-admin/auth';
import { app } from '../config/firebase.js';
import redisUrl from '../../../shared/redis/redis.js';

export const login = async (req, res) => {


// console.log(" Headers:", req.headers['content-type']);
//   console.log(" req.body:", req.body);

  try {
    const { token } = req.body || {};

    if (!token) {
      return res.status(400).json({
        message: 'Auth token is required',
      });
    }

    const decoded = await getAuth(app).verifyIdToken(token);

    // 1. Use 'let' so user can be reassigned if not found
    let user = await User.findOne({
      firebaseUid: decoded.uid,
    });

    if (!user) {
      user = await User.create({
        firebaseUid: decoded.uid,
        name: await decoded.name,
        email: await decoded.email,
        avatar: await decoded.picture,
      });
    }



    const sessionId = crypto.randomUUID();


    await redisUrl.set(
  `session:${sessionId}`,
  JSON.stringify({
    userId: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
  }),
  'EX',
  7 * 24 * 60 * 60
); // 7 days expiration

    // 2. Use res.cookie instead of req.cookie
    res.cookie('session', sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // true in production (HTTPS)
      sameSite: 'lax', // 'lax' is usually safer across dev ports (5173 to 8000)
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: 'Logged in successfully',
      user,
    });
  } catch (err) {
    return res.status(400).json({
      message: `Error in user login: ${err.message || err}`,
    });
  }
};


export const logout = async (req, res) => {
  try {
    const sessionId = req.cookies?.session;
    await redis.del(`session:${sessionId}`);
    res.clearCookie('session');
    return res.status(200).json({
      message: 'Logged out successfully',
    });
  } catch (err) {
    return res.status(400).json({
      message: `Error in user logout: ${err.message || err}`,
    });
  }
};