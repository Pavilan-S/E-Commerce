const { MongoClient } = require('mongodb');

const url = 'mongodb+srv://PavilanDB:pavilan2004@cluster0.3n1fucz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
const dbName = 'E_Commerce';

const client = new MongoClient(url);

async function connectDB() {
  await client.connect();
  console.log("Connected to MongoDB");
  console.log("MongoDB is running at " + url);
  return client.db(dbName);
}
module.exports = connectDB;
