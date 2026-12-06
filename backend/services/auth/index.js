import express from 'express';
import dotenv from 'dotenv';
import {connectDB} from "./config/db.js";
import router from './routes/auth.routes.js'

connectDB();
dotenv.config();

const app = express();


app.use(express.json());
app.get("/",(req,res)=>{
    res.send("Hello from auth") 
})

app.use('/',router)
const port = process.env.PORT || 8001;

app.listen(port, () => console.log(` auth Server is running on port ${port}`));