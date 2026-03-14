const mongoose = require("mongoose");

const logSchema = new mongoose.Schema(
  {
    endpointId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Endpoint",
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["UP", "DOWN"],
      required: true,
    },
    responseTime: {
      type: Number, // milliseconds, null if DOWN
      default: null,
    },
    statusCode: {
      type: Number,
      default: null,
    },
    error: {
      type: String,
      default: null,
    },
    checkedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  { timestamps: false },
);

module.exports = mongoose.model("Log", logSchema);
