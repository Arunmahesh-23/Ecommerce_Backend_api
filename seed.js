const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Product = require("./models/Product");
const Deal = require("./models/Deal");

dotenv.config();

const products = [
  {
    name: "Apple iPhone 16 Pro Max (Desert Titanium, 256 GB)",
    brand: "Apple",
    category: "Mobile Phones",
    price: 132999,
    discount: 10,
    stock: 50,
    rating: 4.8,
    ratingCount: 1363,
    salesCount: 1200,
    description: "Latest iPhone 16 Pro Max",
    image: "",
    specifications: {
      modelNumber: "MYWX3HN/A",
      modelName: "iPhone 16 Pro Max",
      color: "Desert Titanium",
      simType: "Dual Sim(Nano + eSIM)",
      hybridSimSlot: "No",
      touchscreen: true,
      otgCompatible: false,
      soundEnhancements: "Built-in Stereo Speaker",
      dimensions: {
        width: "77.6 mm",
        height: "163 mm",
        depth: "8.25 mm",
        weight: "227 g",
      },
      warranty: { summary: "1 year warranty", domesticWarranty: "1 year" },
      memoryStorage: { internalStorage: "256GB", ram: "8GB" },
    },
  },
  {
    name: "boAt Rockerz 450 Wireless Headphones",
    brand: "boAt",
    category: "Accessories",
    price: 1499,
    discount: 25,
    stock: 200,
    rating: 4.3,
    ratingCount: 1126,
    salesCount: 3000,
    description: "Wireless over-ear headphones",
    image: "",
    specifications: {
      modelNumber: "BR450",
      modelName: "Rockerz 450",
      color: "Black",
      simType: "",
      hybridSimSlot: "",
      touchscreen: false,
      otgCompatible: false,
      soundEnhancements: "40mm Drivers",
      dimensions: { width: "", height: "", depth: "", weight: "250 g" },
      warranty: { summary: "1 year warranty", domesticWarranty: "1 year" },
      memoryStorage: { internalStorage: "", ram: "" },
    },
  },
  {
    name: "Samsung Galaxy S24",
    brand: "Samsung",
    category: "Mobile Phones",
    price: 79999,
    discount: 15,
    stock: 80,
    rating: 4.6,
    ratingCount: 900,
    salesCount: 800,
    description: "Samsung flagship",
    image: "",
    specifications: {
      modelNumber: "SM-S924B",
      modelName: "Galaxy S24",
      color: "Phantom Black",
      simType: "Dual Sim",
      hybridSimSlot: "No",
      touchscreen: true,
      otgCompatible: true,
      soundEnhancements: "Dolby Atmos",
      dimensions: {
        width: "71.8 mm",
        height: "147.6 mm",
        depth: "7.6 mm",
        weight: "167 g",
      },
      warranty: { summary: "1 year warranty", domesticWarranty: "1 year" },
      memoryStorage: { internalStorage: "128GB", ram: "8GB" },
    },
  },
];

const deals = [
  {
    title: "Top Deal - Samsung Fest",
    brand: "Samsung",
    category: "Mobile Phones",
    discountPercent: 20,
    bannerImage: "",
    description: "Special Samsung festival deal",
    startDate: new Date(Date.now() - 1000 * 60 * 60 * 24),
    endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
  },
];

const users = [
  {
    firstName: "Admin",
    lastName: "User",
    username: "admin",
    email: "admin@stackly.test",
    password: bcrypt.hashSync("Admin@123", 10),
    role: "admin",
  },
  {
    firstName: "stack",
    lastName: "ly",
    username: "stackly",
    email: "stackly@example.com",
    password: bcrypt.hashSync("Pass123@", 10),
    role: "user",
  },
];

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo connected");
    await User.deleteMany();
    await Product.deleteMany();
    await Deal.deleteMany();
    await User.insertMany(users);
    await Product.insertMany(products);
    await Deal.insertMany(deals);
    console.log("Data Imported!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
