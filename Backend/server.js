const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const fs = require("fs");
const path = require("path");

// ensure upload folders exist
const uploadDir = path.join(__dirname, "uploads", "room-images");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("Upload folder created:", uploadDir);
}

dotenv.config();

const connectDB = require("./config/db");

const uploadRoutes = require("./routes/uploadRoutes");
const estimateRoutes = require("./routes/estimateRoutes");
const analysisRoutes = require("./routes/analysisRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));


app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

// Routes
app.use("/api", uploadRoutes);

app.use("/api", estimateRoutes);

app.use("/api", analysisRoutes);

app.use("/api", productRoutes);

// Default Route
app.get("/", (req, res) => {
  res.send(
    "AI Home Renovation Backend Running..."
  );
});

// Server Port
const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});