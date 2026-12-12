
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const categoryUrl =
  "https://dazzlingdivabd.com/products/category/Unstitched%20Three%20Piece";

const makeWhatsAppUrl = (name, sku, price) => {
  const message = `Hi, I would like to order: ${name} (SKU: ${sku})\nPrice: ৳${price}\nQuantity: 1`;
  return `https://wa.me/8801750592545?text=${encodeURIComponent(message)}`;
};

const silkDescription = `A refined three-piece ensemble designed for women who appreciate luxury, elegance, and fine craftsmanship. Made from premium Bemberg Silk Jirafe Jacquard, the ensemble features a beautiful jacquard texture, delicate hand embroidery, and refined Jari lace detailing. The coordinated dupatta adds an elegant finishing touch, while the soft cotton bottom ensures comfort.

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

Please note: The actual color may appear slightly different depending on your device screen, display settings, and lighting conditions.`;

const silkProductDetails = {
  top: {
    fabric: "Premium Bemberg Silk Jirafe Jacquard",
    details:
      "Elegant jacquard texture with intricate hand embroidery and Jari lace detailing on the daman and sleeves.",
  },
  dupatta: {
    fabric: "Premium Bemberg Silk Jirafe Jacquard",
    details:
      "Matching jacquard dupatta with ready-made lace finishing on all four sides for a graceful drape.",
  },
  bottom: {
    fabric: "Premium Solid-Color Cotton",
    details:
      "Soft, comfortable, breathable and perfectly coordinated with the ensemble.",
  },
};

const silkPerfectFor = [
  "Weddings",
  "Festive gatherings",
  "Celebrations",
  "Dinner occasions",
  "Parties",
  "Elegant evening wear",
];

const products = [
  {
    name: "Rust Orange DD-2 Silk Katan Unstitched Three Piece",
    sku: "SGL-RUST-ORANGE-DD-2-SIL-555056",
    price: 5500,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788364460/vev3vb38qc0hgsshfo7x.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788364450/tz9tqo846ddhkqxdqlff.png",
    ],
    category: "Unstitched Three Piece",
    collectionName: "Signature Silk Katan",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    color: "Same as Image",
    description: silkDescription,
    productDetails: silkProductDetails,
    perfectFor: silkPerfectFor,
    signature: "Luxury in every thread. Elegance in every detail.",
    colorNote:
      "The actual color may appear slightly different depending on your device screen, display settings, and lighting conditions.",
  },

  {
    name: "Lavender Pure Bemberg Muslin Jacquard Unstitched Three Piece",
    sku: "SGL-LPB-819721",
    price: 3500,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794907109/mtrf7rd1sw7fn6c1ihhz.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794907113/ntrhbveu71w9zmjdjss6.png",
    ],
    category: "Unstitched Three Piece",
    collectionName: "Viscose Silk Katan",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    description: "",
  },

  {
    name: "Mauve Viscose Pashmina Unstitched Three Piece",
    sku: "SGL-MVP-003775",
    price: 4200,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767969/pvlyuwqiepivqnnbhv9y.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767975/mtzbjctvxyurzveuowpq.png",
    ],
    category: "Unstitched Three Piece",
    collectionName: "Royal Pashmina Ensemble",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    description: "",
  },

  {
    name: "Burgundy Viscose Pashmina Unstitched Three Piece",
    sku: "SGL-BVP-917390",
    price: 4200,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767863/sajfhpzmsehvsy1zo9gz.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767869/cmcvmkqu154wkulzgjyg.png",
    ],
    category: "Unstitched Three Piece",
    collectionName: "Royal Pashmina Ensemble",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    description: "",
  },

  {
    name: "Teal Viscose Pashmina Unstitched Three Piece",
    sku: "SGL-TVP-770273",
    price: 4200,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767728/ryyzdn2lh3u4puyl2v3z.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767737/gtrbl7nulrxrhgxhgz6s.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767739/jezlyxisjf5dc35rcgtc.png",
    ],
    category: "Unstitched Three Piece",
    collectionName: "Royal Pashmina Ensemble",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    description: "",
  },

  {
    name: "Purple Viscose Pashmina Unstitched Three Piece",
    sku: "SGL-LVP-463403",
    price: 4200,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767472/ppx8tr46vhgjc9etyibt.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1794767475/zs24lysibtd8cib4ejmx.png",
    ],
    category: "Unstitched Three Piece",
    collectionName: "Royal Pashmina Ensemble",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    description:
      "Fabric: Pashmina\n\nTop: Pure viscose pashmina digital and foil print with hand work.\n\nBottom: Pure pashmina.\n\nDupatta: Pure viscose pashmina digital and foil print.\n\nType: Indian salwar kameez, designer salwar kameez, party wear salwar kameez.",
    productDetails: {
      top: {
        fabric: "Pure viscose pashmina",
        details: "Digital and foil print with hand work.",
      },
      dupatta: {
        fabric: "Pure viscose pashmina",
        details: "Digital and foil print.",
      },
      bottom: {
        fabric: "Pure pashmina",
        details: "",
      },
    },
  },

  {
    name: "Deep Olive Green Silk Katan Unstitched Three Piece",
    sku: "SGL-DEEP-OLIVE-GREEN-SIL-531377",
    price: 5700,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788545486/dvkjsjrd0h7mv2sugqc9.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1788545481/rw0fswt9axtcoznqpkwn.png",
    ],
    category: "Unstitched Three Piece",
    collectionName: "Signature Silk Katan",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    color: "Same as Image",
    description: silkDescription,
    productDetails: silkProductDetails,
    perfectFor: silkPerfectFor,
    signature: "Luxury in every thread. Elegance in every detail.",
    colorNote:
      "The actual color may appear slightly different depending on your device screen, display settings, and lighting conditions.",
  },

  {
    name: "Peach Pure Bemberg Muslin Jacquard Unstitched Three Piece",
    sku: "SGL-POP-495573",
    price: 3500,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1793727460/jmpfaizlgt9ssgubjeur.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1793727468/uwwp8zdje04k7gywzl7d.png",
    ],
    category: "Unstitched Three Piece",
    collectionName: "Viscose Silk Katan",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    description: "",
  },

  {
    name: "Mint Green Pure Bemberg Muslin Jacquard Unstitched Three Piece",
    sku: "SGL-MGP-918567",
    price: 3500,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1793728830/ozeyyzxxq6xsfw8nsvmo.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1793728836/ut4nktqvhbhbkxfky6mp.png",
    ],
    category: "Unstitched Three Piece",
    collectionName: "Viscose Silk Katan",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    description: "",
  },

  {
    name: "Pale Blue Pure Bemberg Muslin Jacquard Unstitched Three Piece",
    sku: "SGL-PBP-060489",
    price: 3500,
    images: [
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1793728024/oft6xgjhynbzkitrud4h.png",
      "https://res.cloudinary.com/zm9w3ipo/image/upload/v1793728028/fmwzhoqptegw57gjja2p.png",
    ],
    category: "Unstitched Three Piece",
    collectionName: "Viscose Silk Katan",
    productType: "Unstitched Three-Piece",
    availability: "In Stock",
    description: "",
  },
];

async function importProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully");
    console.log("Starting Product Import...\n");

    for (const product of products) {
      product.categoryUrl = categoryUrl;
      product.whatsappUrl = makeWhatsAppUrl(
        product.name,
        product.sku,
        product.price
      );

      await Product.findOneAndUpdate(
        { sku: product.sku },
        { $set: product },
        {
          upsert: true,
          returnDocument: "after",
          runValidators: true,
          setDefaultsOnInsert: true,
        }
      );

      console.log("Imported:", product.name);
    }

    console.log("\nAll 10 Products Imported Successfully!");
  } catch (error) {
    console.log("Import Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

importProducts();
