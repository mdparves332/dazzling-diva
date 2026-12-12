
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const products = [
  {
    name: "Lavender Silver Silk Katan Unstitched Three Piece",
    sku: "SGL-LAVENDER-SILVER-SILK-185573",
    price: 5700,
    originalPrice: 5700,
    offerPrice: 5130,
    discountPercentage: 10,
    isOffer: true,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788405383/yka4cx7nppoxjrxahhfa.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788405424/f16uh2ipmsqzzlirklbl.png"
    ],
    category: "Unstitched Three Piece",
    collectionName: "Signature Silk Katan",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    color: "Lavender Silver",
    description:
      "A graceful expression of luxury, craftsmanship, and timeless elegance. This exquisite three-piece ensemble is crafted in premium Bemberg Silk Jirafe Jacquard, featuring a sophisticated solid-color base enhanced with intricate hand embroidery and refined Jari lace detailing. The beautifully finished daman and sleeves add a refined touch, while the matching jacquard dupatta features ready-made lace finishing on all four sides, creating an elegant and luxurious drape. Paired with a premium solid-color cotton bottom, this ensemble offers the perfect balance of luxury, comfort, and timeless style.",
    productDetails: {
      top: {
        fabric: "Premium Bemberg Silk Jirafe Jacquard",
        details:
          "Solid-color base with intricate hand embroidery and elegant Jari lace detailing on the daman and sleeves."
      },
      dupatta: {
        fabric: "Premium Bemberg Silk Jirafe Jacquard",
        details:
          "Matching Lavender Silver with elegant jacquard texture and ready-made lace finishing on all four sides."
      },
      bottom: {
        fabric: "Premium Solid-Color Cotton",
        details:
          "Matching Lavender Silver; soft, comfortable, breathable and designed to complement the ensemble."
      }
    },
    perfectFor: [
      "Weddings",
      "Festive Gatherings",
      "Celebrations",
      "Dinner Occasions",
      "Parties",
      "Elegant Evening Wear"
    ],
    signature: "Luxury in every thread. Elegance in every detail."
  },

  {
    name: "Soft Sage Green Silk Katan Unstitched Three Piece",
    sku: "SGL-SOFT-SAGE-GREEN-SILK-375844",
    price: 5700,
    originalPrice: 5700,
    offerPrice: 5130,
    discountPercentage: 10,
    isOffer: true,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788316412/ohnjvkv63t0utbtwlc2f.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788316399/bfxbnfmmrqxofdywtfs9.png"
    ],
    category: "Unstitched Three Piece",
    collectionName: "Signature Silk Katan",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    color: "Soft Sage Green",
    description:
      "A graceful blend of luxury and timeless elegance. This exquisite three-piece ensemble is crafted in premium Bemberg Silk Jirafe Jacquard, featuring a sophisticated solid-color base enhanced with delicate hand embroidery and elegant Jari lace detailing. The beautifully finished daman and sleeves add a refined touch, while the matching Bemberg Silk Jirafe Jacquard dupatta comes with ready-made lace on all four sides, creating a polished and luxurious drape. Paired with a premium solid-color cotton bottom, this ensemble offers the perfect balance of elegance and everyday comfort.",
    productDetails: {
      top: {
        fabric: "Premium Bemberg Silk Jirafe Jacquard",
        details:
          "Elegant solid-color base with intricate hand embroidery and beautiful Jari lace detailing on daman and sleeves."
      },
      dupatta: {
        fabric: "Premium Bemberg Silk Jirafe Jacquard",
        details:
          "Matching solid color with four-side ready lace finish and a soft, elegant drape."
      },
      bottom: {
        fabric: "Premium Solid-Color Cotton",
        details: "Comfortable and breathable matching cotton bottom."
      }
    },
    perfectFor: [
      "Festive Gatherings",
      "Weddings",
      "Celebrations",
      "Dinner Occasions",
      "Elegant Evening Wear"
    ],
    signature: "Luxury in every thread. Elegance in every detail."
  },

  {
    name: "Pearl Champagne Silk Katan Unstitched Three Piece",
    sku: "SGL-PEARL-CHAMPAGNE-SILK-875579",
    price: 5700,
    originalPrice: 5700,
    offerPrice: 5130,
    discountPercentage: 10,
    isOffer: true,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788330230/fp8gx14dmrzmar8zz0gc.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788330242/ktudkhafridkqp22uigs.png"
    ],
    category: "Unstitched Three Piece",
    collectionName: "Signature Silk Katan",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    color: "Pearl Champagne",
    description:
      "A graceful blend of luxury and timeless elegance. This exquisite three-piece ensemble is crafted in premium Bemberg Silk Jirafe Jacquard, featuring a sophisticated solid-color base enhanced with delicate hand embroidery and elegant Jari lace detailing. The beautifully finished daman and sleeves add a refined touch, while the matching Bemberg Silk Jirafe Jacquard dupatta comes with ready-made lace on all four sides, creating a polished and luxurious drape. Paired with a premium solid-color cotton bottom, this ensemble offers the perfect balance of elegance and everyday comfort.",
    productDetails: {
      top: {
        fabric: "Premium Bemberg Silk Jirafe Jacquard",
        details:
          "Elegant solid-color base with intricate hand embroidery and beautiful Jari lace detailing on daman and sleeves."
      },
      dupatta: {
        fabric: "Premium Bemberg Silk Jirafe Jacquard",
        details:
          "Matching Pearl Champagne color with four-side ready lace finish and a soft, elegant drape."
      },
      bottom: {
        fabric: "Premium Solid-Color Cotton",
        details: "Comfortable and breathable matching cotton bottom."
      }
    },
    perfectFor: [
      "Festive Gatherings",
      "Weddings",
      "Celebrations",
      "Dinner Occasions",
      "Elegant Evening Wear"
    ],
    signature: "Luxury in every thread. Elegance in every detail."
  },

  {
    name: "Teal Blue Silk Katan Unstitched Three Piece",
    sku: "SGL-TEAL-BLUE-SILK-KATAN-341328",
    price: 5700,
    originalPrice: 5700,
    offerPrice: 5130,
    discountPercentage: 10,
    isOffer: true,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788336402/o9qdkxdy1qv0fr8prj3e.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788337853/uiu9ha4o2pe6cgompeo1.png"
    ],
    category: "Unstitched Three Piece",
    collectionName: "Signature Silk Katan",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    color: "Teal Blue",
    description:
      "A refined three-piece ensemble designed for women who appreciate luxury, elegance, and fine craftsmanship. Made from premium Bemberg Silk Jirafe Jacquard, the ensemble features a beautiful jacquard texture, delicate hand embroidery, and refined Jari lace detailing. The coordinated dupatta adds an elegant finishing touch, while the soft cotton bottom ensures comfort.",
    productDetails: {
      top: {
        fabric: "Premium Bemberg Silk Jirafe Jacquard",
        details:
          "Elegant jacquard texture with intricate hand embroidery and Jari lace detailing on the daman and sleeves."
      },
      dupatta: {
        fabric: "Premium Bemberg Silk Jirafe Jacquard",
        details:
          "Matching jacquard dupatta with ready-made lace finishing on all four sides for a graceful drape."
      },
      bottom: {
        fabric: "Premium Solid-Color Cotton",
        details:
          "Soft, comfortable, breathable and perfectly coordinated with the ensemble."
      }
    },
    perfectFor: [
      "Weddings",
      "Festive Gatherings",
      "Celebrations",
      "Dinner Occasions",
      "Parties",
      "Elegant Evening Wear"
    ],
    signature: "Luxury in every thread. Elegance in every detail.",
    colorNote:
      "Actual color may appear slightly different depending on device screen, display settings, and lighting conditions."
  },

  {
    name: "Red Wine Silk Katan Unstitched Three Piece",
    sku: "SGL-TEST-360294",
    price: 5700,
    originalPrice: 5700,
    offerPrice: 5130,
    discountPercentage: 10,
    isOffer: true,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788336127/pxtpkx7adtsp49bo5i27.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788336129/nlazddwwdviorpoas2n6.png"
    ],
    category: "Unstitched Three Piece",
    collectionName: "Signature Silk Katan",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    color: "Red Wine",
    description:
      "A refined three-piece ensemble designed for women who appreciate luxury, elegance, and fine craftsmanship. Made from premium Bemberg Silk Jirafe Jacquard, the ensemble features a beautiful jacquard texture, delicate hand embroidery, and refined Jari lace detailing. The coordinated dupatta adds an elegant finishing touch, while the soft cotton bottom ensures comfort.",
    productDetails: {
      top: {
        fabric: "Premium Bemberg Silk Jirafe Jacquard",
        details:
          "Elegant jacquard texture with intricate hand embroidery and Jari lace detailing on the daman and sleeves."
      },
      dupatta: {
        fabric: "Premium Bemberg Silk Jirafe Jacquard",
        details:
          "Matching jacquard dupatta with ready-made lace finishing on all four sides for a graceful drape."
      },
      bottom: {
        fabric: "Premium Solid-Color Cotton",
        details:
          "Soft, comfortable, breathable and perfectly coordinated with the ensemble."
      }
    },
    perfectFor: [
      "Weddings",
      "Festive Gatherings",
      "Celebrations",
      "Dinner Occasions",
      "Parties",
      "Elegant Evening Wear"
    ],
    signature: "Luxury in every thread. Elegance in every detail.",
    colorNote:
      "Actual color may appear slightly different depending on device screen, display settings, and lighting conditions."
  }
];

async function seedOffers() {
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

      console.log("Offer Product Added:", product.name);
    }

    console.log("All 5 Offer Products Added Successfully");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB Disconnected");
  }
}

seedOffers();
