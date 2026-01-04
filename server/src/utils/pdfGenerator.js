module.exports.generateHistoryPdf = (doc, items) => {
  doc.fontSize(18).text("SmartCrop Prediction Report", {
    align: "center",
  });

  doc.moveDown(1);
  doc.fontSize(10).text(`Generated on: ${new Date().toLocaleString()}`);
  doc.moveDown(2);

  items.forEach((it, idx) => {
    doc
      .fontSize(12)
      .fillColor("#000")
      .text(`${idx + 1}. ${it.type.toUpperCase()} PREDICTION`, {
        underline: true,
      });

    doc.moveDown(0.5);
    doc.fontSize(10).text(`Date: ${new Date(it.createdAt).toLocaleString()}`);

    doc.moveDown(0.5);
    doc.fontSize(11).text("Input:", { underline: true });
    Object.entries(it.input || {}).forEach(([k, v]) => {
      doc.fontSize(10).text(`• ${k}: ${v}`);
    });

    doc.moveDown(0.5);
    doc.fontSize(11).text("Result:", { underline: true });

    if (it.type === "disease") {
      doc.fontSize(10).text(`Disease: ${it.result.disease.replaceAll("_", " ")}`);
      doc.text(`Confidence: ${(it.result.confidence * 100).toFixed(2)}%`);
      doc.text(`Suggestion: ${it.result.suggestion}`);
    } else {
      doc.text(`Model Used: ${it.result.model_used}`);
      doc.text(`Explanation: ${it.result.explain}`);

      doc.moveDown(0.5);
      doc.text("Top Predictions:");
      it.result.predictions.forEach((p) => {
        doc.text(
          `• ${p.crop} — ${(p.confidence * 100).toFixed(2)}%`
        );
      });

      if (it.result.short_term_suggestions?.length) {
        doc.moveDown(0.5);
        doc.text(
          `Suggested Crops: ${it.result.short_term_suggestions.join(", ")}`
        );
      }
    }

    doc.moveDown(1.5);
  });
};
