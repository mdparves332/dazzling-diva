
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    sku: {
      type: String,
      unique: true,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    originalPrice: {
      type: Number,
      default: 0,
    },

    offerPrice: {
      type: Number,
      default: 0,
    },

    discountPercentage: {
      type: Number,
      default: 0,
    },

    isOffer: {
      type: Boolean,
      default: false,
    },

    images: {
      type: [String],
      default: [],
    },

    category: {
      type: String,
      default: "",
    },

    collectionName: {
      type: String,
      default: "",
    },

    productType: {
      type: String,
      default: "",
    },

    availability: {
      type: String,
      default: "In Stock",
    },

    color: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    productDetails: {
      top: {
        fabric: String,
        details: String,
      },

      dupatta: {
        fabric: String,
        details: String,
      },

      bottom: {
        fabric: String,
        details: String,
      },
    },

    perfectFor: {
      type: [String],
      default: [],
    },

    signature: {
      type: String,
      default: "",
    },

    colorNote: {
      type: String,
      default: "",
    },

    whatsappUrl: {
      type: String,
      default: "",
    },

    categoryUrl: {
      type: String,
      default: "",
    },

    isNewArrival: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Product", productSchema);
