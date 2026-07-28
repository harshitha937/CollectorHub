require("dotenv").config();

const connectDB = require("./config/db");

const Product = require("./models/Product");
const Post = require("./models/Post");
const Collection = require("./models/Collection");

const products = require("./seed/products");
const posts = require("./seed/posts");
const createCollectionData = require("./seed/collections");

const importData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Collection.deleteMany();
    await Post.deleteMany();
    await Product.deleteMany();

    // Insert products first
    const insertedProducts = await Product.insertMany(products);

    // Insert posts
    await Post.insertMany(posts);

    // Create collections using inserted product IDs
    const collections = createCollectionData(insertedProducts);

    await Collection.insertMany(collections);

    console.log("✅ Database Seeded Successfully!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding Failed:");
    console.error(error);

    process.exit(1);
  }
};

importData();