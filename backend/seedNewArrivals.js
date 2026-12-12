
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const products = [
  {
    name: "Mauve Viscose Pashmina Unstitched Three Piece",
    sku: "SGL-MVP-003775",
    price: 4200,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767969/pvlyuwqiepivqnnbhv9y.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767975/mtzbjctvxyurzveuowpq.png"
    ],
    category: "Unstitched Three Piece",
    collectionName: "Royal Pashmina Ensemble",
    productType: "Unstitched Three Piece",
    availability: "In Stock",
    color: "Mauve",
    description: "",
    productDetails: {},
    perfectFor: [],
    signature: "",
    colorNote: "",
    whatsappUrl: "https://wa.me/8801750592545",
    categoryUrl: "/category/Unstitched%20Three%20Piece",
    isNewArrival: true
  },
  {
    name: "Burgundy Viscose Pashmina Unstitched Three Piece",
    sku: "SGL-BVP-917390",
    price: 4200,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767863/sajfhpzmsehvsy1zo9gz.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767869/cmcvmkqu154wkulzgjyg.png"
    ],
    category: "Unstitched Three Piece",
    collectionName: "Royal Pashmina Ensemble",
    productType: "Unstitched Three Piece",
    availability: "In Stock",
    color: "Burgundy",
    description: "",
    productDetails: {},
    perfectFor: [],
    signature: "",
    colorNote: "",
    whatsappUrl: "https://wa.me/8801750592545",
    categoryUrl: "/category/Unstitched%20Three%20Piece",
    isNewArrival: true
  },
  {
    name: "Teal Viscose Pashmina Unstitched Three Piece",
    sku: "SGL-TVP-770273",
    price: 4200,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767728/ryyzdn2lh3u4puyl2v3z.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767737/gtrbl7nulrxrhgxhgz6s.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767739/jezlyxisjf5dc35rcgtc.png"
    ],
    category: "Unstitched Three Piece",
    collectionName: "Royal Pashmina Ensemble",
    productType: "Unstitched Three Piece",
    availability: "In Stock",
    color: "Teal",
    description: "",
    productDetails: {},
    perfectFor: [],
    signature: "",
    colorNote: "",
    whatsappUrl: "https://wa.me/8801750592545",
    categoryUrl: "/category/Unstitched%20Three%20Piece",
    isNewArrival: true
  },
  {
    name: "Purple Viscose Pashmina Unstitched Three Piece",
    sku: "SGL-LVP-463403",
    price: 4200,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767472/ppx8tr46vhgjc9etyibt.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767475/zs24lysibtd8cib4ejmx.png"
    ],
    category: "Unstitched Three Piece",
    collectionName: "Royal Pashmina Ensemble",
    productType: "Unstitched Three Piece",
    availability: "In Stock",
    color: "Purple",
    description: "Pure viscose pashmina three piece with digital and foil print and hand work.",
    productDetails: {
      top: {
        fabric: "Pure Viscose Pashmina",
        details: "Digital and foil print with hand work"
      },
      bottom: {
        fabric: "Pure Pashmina",
        details: ""
      },
      dupatta: {
        fabric: "Pure Viscose Pashmina",
        details: "Digital and foil print"
      }
    },
    perfectFor: [
      "Indian Salwar Kameez",
      "Designer Salwar Kameez",
      "Party Wear Salwar Kameez"
    ],
    signature: "",
    colorNote: "",
    whatsappUrl: "https://wa.me/8801750592545",
    categoryUrl: "/category/Unstitched%20Three%20Piece",
    isNewArrival: true
  }
];

async function seedNewArrivals() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    for (const product of products) {
      await Product.findOneAndUpdate(
        { sku: product.sku },
        { $set: product },
        {
          upsert: true,
          new: true,
          runValidators: true
        }
      );

      console.log("Updated:", product.name);
    }

    console.log("All 4 New Arrivals saved successfully!");

    const total = await Product.countDocuments();
    console.log("Total Products in Database:", total);

    await mongoose.disconnect();
  } catch (error) {
    console.error("Seeding Error:", error.message);
    await mongoose.disconnect();
  }
}

seedNewArrivals();
