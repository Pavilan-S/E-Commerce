const { customAlphabet } = require("nanoid");
const { MongoClient } = require("mongodb");

const url = 'mongodb+srv://PavilanDB:pavilan2004@cluster0.3n1fucz.mongodb.net/?retryWrites=true&w=majority';
const dbName = 'E_Commerce';

const nanoid = customAlphabet('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', 4);

async function seedProducts() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db(dbName);
    const productsCollection = db.collection("products");

    const products = [];

    for (let i = 1; i <= 100; i++) {
      products.push({
        _id: nanoid(),
        name: `Product ${i}`,
        description: `Description for product ${i}`,
        price: Math.floor(Math.random() * 1000) + 100,
        quantity: Math.floor(Math.random() * 50) + 1,
      });
    }

    await productsCollection.insertMany(products);
    console.log("Inserted 10 products:", products);
  } catch (err) {
    console.error("Error seeding products:", err);
  } finally {
    await client.close();
  }
}

seedProducts();
