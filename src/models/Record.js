const mongoose = require("mongoose");
const { RECORD_TYPES, CATEGORIES } = require("../utils/constants");

const recordSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than 0"],
    },
    type: {
      type: String,
      required: [true, "Type is required"],
      enum: {
        values: Object.values(RECORD_TYPES),
        message: "Type must be either: income or expense",
      },
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: Object.values(CATEGORIES),
        message: "Invalid category",
      },
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
      default: Date.now,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
      default: "",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Record must belong to a user"],
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  },
);

recordSchema.index({ type: 1, date: -1 });
recordSchema.index({ category: 1 });
recordSchema.index({ createdBy: 1, date: -1 });
recordSchema.index({ deletedAt: 1 });
recordSchema.index({ description: "text" });

recordSchema.methods.softDelete = function () {
  this.deletedAt = new Date();
  return this.save();
};

recordSchema.methods.restore = function () {
  this.deletedAt = null;
  return this.save();
};

module.exports = mongoose.model("Record", recordSchema);
