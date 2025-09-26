import express from "express";
import notesRoute from "./routes/notesRoute.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/ratelimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;


// middleware
app.use(express.json()); // this middleware will parse Json bodies :req.body
app.use(rateLimiter);


// middleware example 
// app.use((req, res, next) => {
//     console.log(`request method: ${req.method}, request url: ${req.url}`);
//     next();
// })


app.use("/api/notes", notesRoute);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server running on port:", PORT)
    });
})



