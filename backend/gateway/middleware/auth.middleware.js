import redis from '../../shared/redis/redis.js';

const protect = async (req, res, next) => {
  try {
    const sessionId = req.cookies?.session;
    if (!sessionId) {
      return res.status(401).json({
        message: 'Unauthorized: No session ID found',
      });
    }

    const sessionData = await redis.get(`session:${sessionId}`);
    if (!sessionData) {
      return res.status(401).json({
        message: 'Unauthorized: Invalid session ID',
      });
    }

    req.user = JSON.parse(sessionData);
    next();
  } catch (err) {
    return res.status(500).json({
      message: `Error in authentication middleware: ${err.message || err}`,
    });
  }
};

export default protect;