import express from 'express';
import dotenv from 'dotenv';
import {connectDB} from "./config/db.js";
// import router from './routes/auth.routes.js'

dotenv.config();

connectDB();


const app = express();


app.use(express.json());
app.get("/",(req,res)=>{
    res.send("Hello from chat") 
})

// app.use('/',router)
const port = process.env.PORT || 8002;

app.listen(port, () => console.log(` chat Server is running on port ${port}`));