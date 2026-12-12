
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const products = [
  // STITCHED THREE PIECE

  {
    name: "Blue Boutique Stitched Three Piece",
    sku: "SAMPLE-STP-001",
    price: 4500,
    category: "Stitched Three Piece",
    productType: "Stitched Three-Piece",
    collectionName: "Bangladeshi Collection",
    availability: "In Stock",
    color: "Blue",
    description: "Bangladeshi boutique style three piece with printed kameez, matching salwar and dupatta.",
    images: [
      "https://shopbasebd.com/public/uploads/shop/products/1723305078_L_2.jpg"
    ],
    perfectFor: ["Eid", "Party Wear"],
    signature: "Bangladeshi Boutique",
    isNewArrival: true,
    categoryUrl: "/category/Stitched%20Three%20Piece"
  },
  {
    name: "Pink Printed Cotton Three Piece",
    sku: "SAMPLE-STP-002",
    price: 3800,
    category: "Stitched Three Piece",
    productType: "Cotton Three-Piece",
    collectionName: "Bangladeshi Collection",
    availability: "In Stock",
    color: "Pink",
    description: "Traditional printed salwar kameez set with matching orna, inspired by Bangladeshi everyday fashion.",
    images: [
      "https://smartdeal.com.bd/public/uploads/all/gyHQaLKnqUQfG6N27VYrEVr0Tvo8JObCP9BDEDcW.jpg"
    ],
    perfectFor: ["Casual Wear", "Daily Wear"],
    signature: "Cotton Collection",
    isNewArrival: true,
    categoryUrl: "/category/Stitched%20Three%20Piece"
  },
  {
    name: "Maroon Embroidered Silk Three Piece",
    sku: "SAMPLE-STP-003",
    price: 4900,
    category: "Stitched Three Piece",
    productType: "Embroidered Three-Piece",
    collectionName: "Bangladeshi Collection",
    availability: "In Stock",
    color: "Maroon",
    description: "A traditional embroidered three piece with matching kameez, salwar and dupatta.",
    images: [
      "https://salebazarbd.com/uploads/products/featured/b659a150ccdd6d7436baed2173e53df3.jpg"
    ],
    perfectFor: ["Wedding", "Festive Wear"],
    signature: "Festive Collection",
    isNewArrival: false,
    categoryUrl: "/category/Stitched%20Three%20Piece"
  },
  {
    name: "Traditional Multicolor Stitched Three Piece",
    sku: "SAMPLE-STP-004",
    price: 4200,
    category: "Stitched Three Piece",
    productType: "Stitched Three-Piece",
    collectionName: "Bangladeshi Collection",
    availability: "In Stock",
    color: "Multicolor",
    description: "A colorful traditional salwar kameez set with coordinated dupatta.",
    images: [
      "https://twelvebd.com/cdn/shop/files/RA-3PCS-TW26-03EF-108572_4.jpg?v=1771993004"
    ],
    perfectFor: ["Eid", "Traditional Wear"],
    signature: "Bengali Style",
    isNewArrival: false,
    categoryUrl: "/category/Stitched%20Three%20Piece"
  },

  // SAREE

  {
    name: "Red Tangail Jamdani Cotton Saree",
    sku: "SAMPLE-SAR-001",
    price: 4490,
    category: "Saree",
    productType: "Tangail Jamdani Saree",
    collectionName: "Bangladeshi Saree Collection",
    availability: "In Stock",
    color: "Red",
    description: "Traditional red Tangail Jamdani cotton saree inspired by the handloom heritage of Bangladesh.",
    images: [
      "https://anvicouture.com/cdn/shop/files/4_9_20253_59_21PM.jpg?crop=center&height=2350&v=1744264525&width=1783"
    ],
    perfectFor: ["Wedding", "Eid", "Festive Wear"],
    signature: "Tangail Jamdani",
    isNewArrival: true,
    categoryUrl: "/category/Saree"
  },
  {
    name: "Pink Floral Tangail Jamdani Saree",
    sku: "SAMPLE-SAR-002",
    price: 4390,
    category: "Saree",
    productType: "Jamdani Saree",
    collectionName: "Bangladeshi Saree Collection",
    availability: "In Stock",
    color: "Pink",
    description: "A pink floral Tangail cotton Jamdani saree with traditional woven patterns.",
    images: [
      "https://www.tamalboutique.com/cdn/shop/files/Moss_green_allover_floral_handwoven_pure_cotton_jamdani_saree_full2.jpg?v=1766128383&width=1200"
    ],
    perfectFor: ["Traditional Wear", "Festive Wear"],
    signature: "Tangail Handloom",
    isNewArrival: true,
    categoryUrl: "/category/Saree"
  },
  {
    name: "Classic Red Bengali Saree",
    sku: "SAMPLE-SAR-003",
    price: 5200,
    category: "Saree",
    productType: "Traditional Saree",
    collectionName: "Bangladeshi Saree Collection",
    availability: "In Stock",
    color: "Red",
    description: "A graceful red traditional saree inspired by Bengali cultural fashion.",
    images: [
      "https://www.banglarsare.com/cdn/shop/articles/dhkai_jamdani_saree_1200x1200.webp?v=1713330248"
    ],
    perfectFor: ["Pohela Boishakh", "Cultural Events"],
    signature: "Bengali Heritage",
    isNewArrival: false,
    categoryUrl: "/category/Saree"
  },
  {
    name: "Pink and Blue Handloom Style Saree",
    sku: "SAMPLE-SAR-004",
    price: 4800,
    category: "Saree",
    productType: "Cotton Jamdani Saree",
    collectionName: "Bangladeshi Saree Collection",
    availability: "In Stock",
    color: "Pink and Blue",
    description: "A colorful saree inspired by traditional Tangail handloom designs.",
    images: [
      "https://soul-india.in/cdn/shop/files/1145176670.jpg?v=1716040290"
    ],
    perfectFor: ["Casual Wear", "Festive Wear"],
    signature: "Handloom Collection",
    isNewArrival: false,
    categoryUrl: "/category/Saree"
  },

  // DUPATTA

  {
    name: "Pastel Turquoise Cotton Orna",
    sku: "SAMPLE-DUP-001",
    price: 1200,
    category: "Dupatta",
    productType: "Cotton Orna",
    collectionName: "Bangladeshi Orna Collection",
    availability: "In Stock",
    color: "Turquoise",
    description: "A pastel turquoise cotton orna with printed motifs and a decorative border.",
    images: [
      "https://twelvebd.com/cdn/shop/files/RA-DUP-TW24-11WN-70420_3_1917334c-b7a3-49ae-934b-e35a7d46c51e.jpg?v=1756708416"
    ],
    perfectFor: ["Casual Wear", "Daily Wear"],
    signature: "Cotton Orna",
    isNewArrival: true,
    categoryUrl: "/category/Dupatta"
  },
  {
    name: "Traditional Printed Bangladeshi Orna",
    sku: "SAMPLE-DUP-002",
    price: 950,
    category: "Dupatta",
    productType: "Printed Orna",
    collectionName: "Bangladeshi Orna Collection",
    availability: "In Stock",
    color: "Multicolor",
    description: "A lightweight printed orna suitable for pairing with traditional salwar kameez.",
    images: [
      "https://img.drz.lazcdn.com/static/bd/p/54ecec20f951d514b43386c5f3548f32.jpg_720x720q80.jpg"
    ],
    perfectFor: ["Daily Wear", "Casual Wear"],
    signature: "Printed Orna",
    isNewArrival: false,
    categoryUrl: "/category/Dupatta"
  },
  {
    name: "Elegant Embroidered Style Dupatta",
    sku: "SAMPLE-DUP-003",
    price: 1500,
    category: "Dupatta",
    productType: "Embroidered Dupatta",
    collectionName: "Bangladeshi Orna Collection",
    availability: "In Stock",
    color: "Brown",
    description: "A decorative dupatta with a traditional border, suitable for festive outfits.",
    images: [
      "https://img.drz.lazcdn.com/static/bd/p/fe3529a66b4fdf6990c100c7b559adf7.jpg_720x720q80.jpg_.webp"
    ],
    perfectFor: ["Eid", "Festive Wear"],
    signature: "Festive Dupatta",
    isNewArrival: true,
    categoryUrl: "/category/Dupatta"
  },
  {
    name: "Soft Cotton Traditional Orna",
    sku: "SAMPLE-DUP-004",
    price: 1100,
    category: "Dupatta",
    productType: "Cotton Dupatta",
    collectionName: "Bangladeshi Orna Collection",
    availability: "In Stock",
    color: "Multicolor",
    description: "A soft cotton orna inspired by the traditional clothing of Bangladesh.",
    images: [
      "https://img.drz.lazcdn.com/static/bd/p/41a0991ac937084af7588c07e7541b4c.jpg_720x720q80.jpg"
    ],
    perfectFor: ["Casual Wear", "Traditional Wear"],
    signature: "Everyday Orna",
    isNewArrival: false,
    categoryUrl: "/category/Dupatta"
  },

  // MATCHING ACCESSORIES

  {
    name: "Traditional Bengali Gold Tone Necklace Set",
    sku: "SAMPLE-ACC-001",
    price: 1800,
    category: "Matching Accessories",
    productType: "Necklace Set",
    collectionName: "Traditional Accessories Collection",
    availability: "In Stock",
    color: "Gold",
    description: "A traditional Bengali style necklace set with matching earrings and decorative details.",
    images: [
      "https://mygoldenwish.com/cdn/shop/files/Neck111.1.png?v=1752414166&width=1946"
    ],
    perfectFor: ["Wedding", "Festive Wear"],
    signature: "Bengali Jewelry",
    isNewArrival: true,
    categoryUrl: "/category/Matching%20Accessories"
  },
  {
    name: "Traditional Gold Tone Jhumka Earrings",
    sku: "SAMPLE-ACC-002",
    price: 850,
    category: "Matching Accessories",
    productType: "Jhumka Earrings",
    collectionName: "Traditional Accessories Collection",
    availability: "In Stock",
    color: "Gold",
    description: "Traditional Bengali inspired gold-tone earrings for saree and three piece outfits.",
    images: [
      "https://kenixfashion.com/assets/journey-3-B1FlknDy.jpg"
    ],
    perfectFor: ["Party Wear", "Wedding"],
    signature: "Traditional Earrings",
    isNewArrival: false,
    categoryUrl: "/category/Matching%20Accessories"
  },
  {
    name: "Decorative Bengali Style Bangles",
    sku: "SAMPLE-ACC-003",
    price: 1100,
    category: "Matching Accessories",
    productType: "Bangles",
    collectionName: "Traditional Accessories Collection",
    availability: "In Stock",
    color: "Gold",
    description: "Decorative traditional bangles inspired by Bengali festive jewelry.",
    images: [
      "https://mahalaxmisaraf.in/images/mahalaxmi-gold-bangles-jhumka.jpg"
    ],
    perfectFor: ["Eid", "Wedding", "Festive Wear"],
    signature: "Bengali Bangles",
    isNewArrival: false,
    categoryUrl: "/category/Matching%20Accessories"
  },
  {
    name: "Traditional Gold Tone Jewelry Bracelet",
    sku: "SAMPLE-ACC-004",
    price: 750,
    category: "Matching Accessories",
    productType: "Bracelet",
    collectionName: "Traditional Accessories Collection",
    availability: "In Stock",
    color: "Gold",
    description: "A traditional gold-tone bracelet to complete a festive Bengali outfit.",
    images: [
      "https://www.thedailystar.net/sites/default/files/styles/big_744x558/public/images/2024/12/14/whatsapp_image_2024-12-02_at_22.50.50_48ce7356.jpg?h=f5739661"
    ],
    perfectFor: ["Party Wear", "Traditional Wear"],
    signature: "Traditional Jewelry",
    isNewArrival: true,
    categoryUrl: "/category/Matching%20Accessories"
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully");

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
    }

    console.log(`${products.length} products updated successfully!`);

    const total = await Product.countDocuments();
    console.log("Total products in database:", total);

  } catch (error) {
    console.log("Import Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
