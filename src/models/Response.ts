import mongoose from "mongoose";

const ResponseSchema = new mongoose.Schema(
  {
    formId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Form",
      required: true,
      index: true,
    },

    answers: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    // Submitter info
    submittedBy: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      default: "",
    },

    // Response status
    status: {
      type: String,
      enum: ["submitted", "reviewed", "approved", "rejected"],
      default: "submitted",
    },

    // Browser/IP tracking
    ipAddress: {
      type: String,
      default: "",
    },

    userAgent: {
      type: String,
      default: "",
    },

    // Score (quiz forms ke liye)
    score: {
      type: Number,
      default: 0,
    },

    // Notes by admin
    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const ResponseModel =
  mongoose.models.Response || mongoose.model("Response", ResponseSchema);

export default ResponseModel;
