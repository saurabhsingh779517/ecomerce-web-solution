const  express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const productRoutes =  require("./routes/productRoutes")
const dotenv = require("dotenv");
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());


app.get("/", (req, res) => {
  res.send("shopy backend is working!");
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
 app.use("/api/orders", require("./routes/orderRoutes"));
// app.use("/api/payments", require("./routes/paymentRoutes"));
// app.use("/api/analytics", require("./routes/analyticsRoutes"));
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
