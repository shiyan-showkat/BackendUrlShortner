import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { createurl } from "./routes/url.routes.js";
import cors from "cors";

dotenv.config();
mongoose
  .connect(process.env.MONGO_DB_URL)
  .then((res) => console.log("mongo db connected"))
  .catch((err) => console.log("mongo db connection error", err));

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());
app.use("/api/v1/", createurl);
app.use("/api/v1/", createurl);

app.listen(process.env.PORT, () => {
  console.log(`app is listening on port: ${process.env.PORT}`);
});
