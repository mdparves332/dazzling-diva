
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const productData = {
  name: "Lavender Pure Bemberg Muslin Jacquard Unstitched Three Piece",

  sku: "SGL-LPB-819721",

  price: 3500,

  images: [
    "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794907109/mtrf7rd1sw7fn6c1ihhz.png",
    "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794907113/ntrhbveu71w9zmjdjss6.png"
  ],

  category: "Unstitched Three Piece",

  collectionName: "Viscose Silk Katan",

  productType: "Unstitched Three-Piece",

  availability: "In Stock",

  color: "",

  description: "",

  productDetails: {},

  perfectFor: [],

  signature: "",

  colorNote: "",

  whatsappUrl: "https://wa.me/8801750592545?text=Hi%2C%20I%20would%20like%20to%20order%3A%20Lavender%20Pure%20Bemberg%20Muslin%20Jacquard%20Unstitched%20Three%20Piece%20%28SKU%3A%20SGL-LPB-819721%29%0APrice%3A%20%E0%A7%B33500%0AQuantity%3A%201",

  categoryUrl: "https://dazzlingdivabd.com/products/category/Unstitched%20Three%20Piece",

  isNewArrival: false
};

async function importProduct() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const product = await Product.findOneAndUpdate(
      { sku: productData.sku },
      productData,
      {
        returnDocument: "after",
        upsert: true,
        runValidators: true
      }
    );

    console.log("Second Product Imported Successfully!");
    console.log("Name:", product.name);
    console.log("SKU:", product.sku);
    console.log("Price:", product.price);

  } catch (error) {
    console.log("Import Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

importProduct();
