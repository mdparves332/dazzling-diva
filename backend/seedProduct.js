
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const productData = {
  name: "Rust Orange DD-2 Silk Katan Unstitched Three Piece",

  sku: "SGL-RUST-ORANGE-DD-2-SIL-555056",

  price: 5500,

  images: [
    "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788364460/vev3vb38qc0hgsshfo7x.png",
    "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788364450/tz9tqo846ddhkqxdqlff.png"
  ],

  category: "Unstitched Three Piece",

  collectionName: "Signature Silk Katan",

  productType: "Unstitched Three-Piece",

  availability: "In Stock",

  color: "Same as Image",

  description: `A refined three-piece ensemble designed for women who appreciate luxury, elegance, and fine craftsmanship. Made from premium Bemberg Silk Jirafe Jacquard, the ensemble features a beautiful jacquard texture, delicate hand embroidery, and refined Jari lace detailing. The coordinated dupatta adds an elegant finishing touch, while the soft cotton bottom ensures comfort.

Product Details:

Product Type: Unstitched Three-Piece
Color: Same as Image

Top / Kameez:
Fabric: Premium Bemberg Silk Jirafe Jacquard
Details: Elegant jacquard texture with intricate hand embroidery and Jari lace detailing on the daman and sleeves.

Dupatta:
Fabric: Premium Bemberg Silk Jirafe Jacquard
Details: Matching jacquard dupatta with ready-made lace finishing on all four sides for a graceful drape.

Bottom:
Fabric: Premium Solid-Color Cotton
Details: Soft, comfortable, breathable and perfectly coordinated with the ensemble.

Perfect For:
Weddings, festive gatherings, celebrations, dinner occasions, parties, and elegant evening wear.

Dazzling Diva Signature:
Luxury in every thread. Elegance in every detail.

Please note: The actual color may appear slightly different depending on your device screen, display settings, and lighting conditions.`,

  productDetails: {
    top: {
      fabric: "Premium Bemberg Silk Jirafe Jacquard",
      details: "Elegant jacquard texture with intricate hand embroidery and Jari lace detailing on the daman and sleeves."
    },

    dupatta: {
      fabric: "Premium Bemberg Silk Jirafe Jacquard",
      details: "Matching jacquard dupatta with ready-made lace finishing on all four sides for a graceful drape."
    },

    bottom: {
      fabric: "Premium Solid-Color Cotton",
      details: "Soft, comfortable, breathable and perfectly coordinated with the ensemble."
    }
  },

  perfectFor: [
    "Weddings",
    "Festive gatherings",
    "Celebrations",
    "Dinner occasions",
    "Parties",
    "Elegant evening wear"
  ],

  signature: "Luxury in every thread. Elegance in every detail.",

  colorNote: "The actual color may appear slightly different depending on your device screen, display settings, and lighting conditions.",

  whatsappUrl: "https://wa.me/8801750592545?text=Hi%2C%20I%20would%20like%20to%20order%3A%20Rust%20Orange%20DD-2%20Silk%20Katan%20Unstitched%20Three%20Piece%20%28SKU%3A%20SGL-RUST-ORANGE-DD-2-SIL-555056%29%0APrice%3A%20%E0%A7%B35500%0AQuantity%3A%201",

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

    console.log("Product Imported Successfully!");
    console.log("Product Name:", product.name);
    console.log("SKU:", product.sku);
    console.log("Price:", product.price);
  } catch (error) {
    console.log("Import Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

importProduct();
