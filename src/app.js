import express from "express";
import { DB_NAME } from "./config/constant.js";

const app = express(); //create express app

import userRoutes from "./routes/user.route.js";

app.use(express.json()); //middleware to parse JSON request bodies

app.use("/api/v1/users", userRoutes); //use user routes
// app.use("/api/v1/posts", postRoutes); //use post routes

export default app;