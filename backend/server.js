const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const dbConnect = require("./config/db");

const productRoutes = require("./routes/productRoutes");

dotenv.config();

const app = express();

// middlewares

app.use(cors());
app.use(express.json());

// test api
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Product managment API is running",
  });
});

// product routes
app.use("/api/products", productRoutes);

// start server after database connection

const startServer = async () => {
  await dbConnect();

  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
};

startServer();
