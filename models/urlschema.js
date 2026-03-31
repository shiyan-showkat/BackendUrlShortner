import mongoose from "mongoose";

const urlschema = new mongoose.Schema({
  shortId: {
    type: String,
  },
  originalurl: {
    type: String,
  },
});
export const url = mongoose.model("url", urlschema);
