import Redis from 'ioredis';

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

// 1. Pehle Redis client ka instance banayein
const redisClient = new Redis(redisUrl);

// 2. Event listeners client instance par lagayein
redisClient.on('connect', () => {
  console.log('Connected to Redis');
});

redisClient.on('error', (err) => {
  console.error('Redis error:', err);
});

// 3. Client instance export karein
export default redisClient;