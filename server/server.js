import express from 'express'
import cors from "cors"
import "dotenv/config"
import connectDB from './config/db.js'
import authRouter from './routes/authRoutes.js';
import rankRouter from './routes/rankRoutes.js';
import analysisRouter from './routes/analysisRoutes.js';
import { startRankTrackingCron } from './cron/rankTrackingCron.js';

connectDB();
const app = express()

// app.use(cors())
app.use(cors({
  origin: ["https://ai-seo-rank-tracker-1.onrender.com", "http://localhost:5173"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json())

app.get('/', (req , res)=>{
    res.send("Server is running")
})

app.use('/api/auth', authRouter);
app.use("/api/rank", rankRouter);
app.use("/api/analysis", analysisRouter);

// Start cron jobs -> This below function track for you every day
startRankTrackingCron();

const PORT = process.env.PORT || 5000

app.listen(PORT, ()=>{
    console.log(`server running on port ${PORT}`)
})