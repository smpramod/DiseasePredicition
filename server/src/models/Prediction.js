// server/src/models/Prediction.js
/*
const mongoose = require("mongoose");

const PredictionSchema = new mongoose.Schema({
  user: { type: String, default: "anonymous" },
  type: { type: String, enum: ["crop", "disease"], required: true },
  input: { type: Object, required: true },
  result: { type: Object, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Prediction", PredictionSchema);
*/
const mongoose = require("mongoose");

const PredictionSchema = new mongoose.Schema({
  user: { type: String, default: "anonymous" },
  type: { type: String, enum: ["crop", "disease"], required: true },
  input: { type: Object, required: true },
  result: { type: Object, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Prediction", PredictionSchema);
