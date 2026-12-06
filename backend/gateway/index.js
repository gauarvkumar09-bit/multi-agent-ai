import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import proxy from 'express-http-proxy';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import  protect  from './middleware/auth.middleware.js';
import  {getme}  from './controllers/getme.controller.js';
import { proxyWithHeader } from './utiles/proxyWithHeader.js';
dotenv.config();

const app = express();

const corsOptions = {
  origin: 'http://localhost:5173',
  credentials: true,
};

app.use(cookieParser());
app.use(cors(corsOptions));
app.use(morgan("dev"));
app.use(express.json());

// ✅ Proxy configuration:
app.use(
  "/auth",
  proxy(process.env.AUTH_SERVICE, {
    proxyReqPathResolver: function (req) {
      // /auth/login ko downstream service ke liye /login banayega
      return req.originalUrl.replace(/^\/auth/, "") || "/";
    }
    // Note: proxyReqBodyDecorator ko poori tarah hata diya hai
  })
);
app.use("/chat",proxyWithHeader(process.env.CHAT_SERVICE));

// Gateway ke apne routes ke liye express.json()



app.get('/me',protect,getme)

app.get("/", (req, res) => {
  res.send("Hello from gateway");
});

const port = process.env.PORT || 8000;
app.listen(port, () => console.log(`Gateway server is running on port ${port}`));