// src/controllers/predictController.js
/*
const axios = require("axios");
const FormData = require("form-data");
const PDFDocument = require("pdfkit");
const stream = require("stream");
const Prediction = require("../models/Prediction");
require("dotenv").config();

// ✅ Define environment variables with fallback defaults
const FLASK_CROP_API = process.env.FLASK_CROP_API || "http://localhost:8001/predict-crop";
const FLASK_DISEASE_API = process.env.FLASK_DISEASE_API || "http://localhost:8001/predict-disease";


// ------------------- Crop Prediction -------------------
exports.predictCrop = async (req, res) => {
  try {
    const resp = await axios.post(FLASK_CROP_API, req.body);
    const result = resp.data;

    // Save to MongoDB
    const p = new Prediction({
      user: req.user ? req.user.id : "anonymous",
      type: "crop",
      input: req.body,
      result,
    });
    await p.save();

    res.json(result);
  } catch (err) {
    console.error("Error in predictCrop:", err.message);
    res.status(500).json({ error: "Crop Prediction Failed" });
  }
};
*/
/*
// ------------------- Disease Prediction -------------------
exports.predictDisease = async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ error: "No image file provided" });

    const form = new FormData();
    form.append("image", req.file.buffer, {
      filename: req.file.originalname || "upload.jpg",
    });

    const resp = await axios.post(FLASK_DISEASE_API, form, {
      headers: form.getHeaders(),
    });
    const result = resp.data;

    const p = new Prediction({
      user: req.user ? req.user.id : "anonymous",
      type: "disease",
      input: { filename: req.file.originalname },
      result,
    });
    await p.save();

    res.json(result);
  } catch (err) {
    console.error("Error in predictDisease:", err.message);
    res.status(500).json({ error: "Disease Prediction Failed" });
  }
};

// ------------------- Fetch History -------------------
exports.getHistory = async (req, res) => {
  try {
    const userId = req.query.userId || "anonymous";
    const items = await Prediction.find({ user: userId }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error("Error in getHistory:", err.message);
    res.status(500).json({ error: "Failed to fetch history" });
  }
};

// ------------------- Download PDF -------------------
exports.downloadHistoryPdf = async (req, res) => {
  try {
    const userId = req.query.userId || "anonymous";
    const items = await Prediction.find({ user: userId }).sort({ createdAt: -1 });

    const doc = new PDFDocument({ margin: 30, size: "A4" });
    const passthrough = new stream.PassThrough();
    res.setHeader("Content-disposition", "attachment; filename=history.pdf");
    res.setHeader("Content-type", "application/pdf");

    doc.pipe(passthrough);
    doc.fontSize(18).text("SmartCrop Prediction History", { align: "center" });
    doc.moveDown();

    items.forEach((it, idx) => {
      doc.fontSize(12).text(`${idx + 1}. Type: ${it.type}`);
      doc.fontSize(10).text(`Input: ${JSON.stringify(it.input)}`);
      doc.text(`Result: ${JSON.stringify(it.result)}`);
      doc.moveDown();
    });

    doc.end();
    passthrough.pipe(res);
  } catch (err) {
    console.error("Error in downloadHistoryPdf:", err.message);
    res.status(500).json({ error: "Failed to download PDF" });
  }
};
*/
/*
// src/controllers/predictController.js
const axios = require("axios");
const FormData = require("form-data");
const PDFDocument = require("pdfkit");
const stream = require("stream");
const Prediction = require("../models/Prediction");
require("dotenv").config();

const { FLASK_CROP_API, FLASK_DISEASE_API } = process.env;

// ------------------- Crop Prediction -------------------
exports.predictCrop = async (req, res) => {
  try {
    const resp = await axios.post(FLASK_CROP_API, req.body);
    const result = resp.data;

    const p = new Prediction({
      user: req.user ? req.user.id : "anonymous",
      type: "crop",
      input: req.body,
      result,
    });
    await p.save();

    res.json(result);
  } catch (err) {
    console.error("Error in predictCrop:", err.message);
    res.status(500).json({ error: "Crop Prediction Failed" });
  }
};

// ------------------- Disease Prediction -------------------
exports.predictDisease = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No image file provided" });

    const form = new FormData();
    form.append("image", req.file.buffer, { filename: req.file.originalname || "upload.jpg" });

    const resp = await axios.post(FLASK_DISEASE_API, form, { headers: form.getHeaders() });
    const result = resp.data;

    const p = new Prediction({
      user: req.user ? req.user.id : "anonymous",
      type: "disease",
      input: { filename: req.file.originalname },
      result,
    });
    await p.save();

    res.json(result);
  } catch (err) {
    console.error("Error in predictDisease:", err.message);
    res.status(500).json({ error: "Disease Prediction Failed" });
  }
};

// ------------------- Fetch History -------------------
exports.getHistory = async (req, res) => {
  try {
    const userId = req.query.userId || "anonymous";
    const items = await Prediction.find({ user: userId }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error("Error in getHistory:", err.message);
    res.status(500).json({ error: "Failed to fetch history" });
  }
};

// ------------------- Download PDF -------------------
exports.downloadHistoryPdf = async (req, res) => {
  try {
    const userId = req.query.userId || "anonymous";
    const items = await Prediction.find({ user: userId }).sort({ createdAt: -1 });

    const doc = new PDFDocument({ margin: 30, size: "A4" });
    const passthrough = new stream.PassThrough();
    res.setHeader("Content-Disposition", "attachment; filename=history.pdf");
    res.setHeader("Content-Type", "application/pdf");

    doc.pipe(passthrough);
    doc.fontSize(18).text("SmartCrop Prediction History", { align: "center" });
    doc.moveDown();

    items.forEach((it, idx) => {
      doc.fontSize(12).text(`${idx + 1}. Type: ${it.type}`);
      doc.fontSize(10).text(`Input: ${JSON.stringify(it.input)}`);
      doc.text(`Result: ${JSON.stringify(it.result)}`);
      doc.moveDown();
    });

    doc.end();
    passthrough.pipe(res);
  } catch (err) {
    console.error("Error in downloadHistoryPdf:", err.message);
    res.status(500).json({ error: "Failed to download PDF" });
  }
};
*/
const axios = require("axios");
const FormData = require("form-data");
const PDFDocument = require("pdfkit");
const stream = require("stream");
const Prediction = require("../models/Prediction");
const { generateHistoryPdf } = require("../utils/pdfGenerator");
require("dotenv").config();

const { FLASK_CROP_API, FLASK_DISEASE_API } = process.env;

// ------------------- Crop Prediction -------------------
exports.predictCrop = async (req, res) => {
  try {
    const resp = await axios.post(FLASK_CROP_API, req.body);
    const result = resp.data;

    const p = new Prediction({
      user: req.user ? req.user.id : "anonymous",
      type: "crop",
      input: req.body,
      result,
    });
    await p.save();

    res.json(result);
  } catch (err) {
    console.error("Error in predictCrop:", err.message);
    res.status(500).json({ error: "Crop Prediction Failed" });
  }
};

// ------------------- Disease Prediction -------------------
exports.predictDisease = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image file provided" });
    }

    const form = new FormData();
    form.append("image", req.file.buffer, {
      filename: req.file.originalname || "upload.jpg",
    });

    const resp = await axios.post(FLASK_DISEASE_API, form, {
      headers: form.getHeaders(),
    });

    const result = resp.data;

    const p = new Prediction({
      user: req.user ? req.user.id : "anonymous",
      type: "disease",
      input: { filename: req.file.originalname },
      result,
    });
    await p.save();

    res.json(result);
  } catch (err) {
    console.error("Error in predictDisease:", err.message);
    res.status(500).json({ error: "Disease Prediction Failed" });
  }
};

// ------------------- Fetch History -------------------
exports.getHistory = async (req, res) => {
  try {
    const userId = req.query.userId || "anonymous";
    const items = await Prediction.find({ user: userId }).sort({
      createdAt: -1,
    });
    res.json(items);
  } catch (err) {
    console.error("Error in getHistory:", err.message);
    res.status(500).json({ error: "Failed to fetch history" });
  }
};

// ------------------- Download PDF -------------------
exports.downloadHistoryPdf = async (req, res) => {
  try {
    const userId = req.query.userId || "anonymous";
    const items = await Prediction.find({ user: userId }).sort({
      createdAt: -1,
    });

    const doc = new PDFDocument({ margin: 30, size: "A4" });
    const passthrough = new stream.PassThrough();

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=SmartCrop_History.pdf"
    );
    res.setHeader("Content-Type", "application/pdf");

    doc.pipe(passthrough);

    // Delegate formatting to utility
    generateHistoryPdf(doc, items);

    doc.end();
    passthrough.pipe(res);
  } catch (err) {
    console.error("Error in downloadHistoryPdf:", err.message);
    res.status(500).json({ error: "Failed to download PDF" });
  }
};
