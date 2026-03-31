import { urlshortner, geturlshortner } from "../controllers/url.controller.js";
import express from "express";

const createurl = express.Router();
createurl.post("/url", urlshortner);
createurl.get("/:shortIds", geturlshortner);
export { createurl };
