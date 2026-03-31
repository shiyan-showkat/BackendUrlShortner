import { url } from "../models/urlschema.js";
import { nanoid } from "nanoid";

const urlshortner = async (req, res) => {
  const nanoids = nanoid(8);
  const { originalurl } = req.body;
  if (!originalurl) {
    return res.status(400).json({ message: "short id is required" });
  }
  const create = await url.create({
    shortId: nanoids,
    originalurl,
  });
  return res.status(201).json({ message: "url created successfully", create });
};

const geturlshortner = async (req, res) => {
  const { shortIds } = req.params;

  if (!shortIds) {
    return res.status(400).json({ message: "shortid is missing" });
  }
  const find = await url.findOne({ shortId: shortIds });

  res.redirect(find.originalurl);
  return res.status(200).json({ message: "url shortened successfully", find });
};
export { urlshortner, geturlshortner };
