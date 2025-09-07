const express = require("express");
const cors = require("cors");
const loginRoute = require("./services/login");
const signUpRoute = require("./services/signup");
const productsRoute = require("./services/products");
const orderPath = require("./services/orders");
const app = express();
app.use(cors());
app.use(express.json());

app.use("/login", loginRoute);
app.use("/signup", signUpRoute);
app.use("/products", productsRoute);
app.use("/neworder",orderPath);
app.use("/orders",orderPath);
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
