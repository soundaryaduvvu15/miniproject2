const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/canteendb")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const canteenRoutes = require("./routes/canteenroutes");

app.use("/canteen", canteenRoutes);

app.get("/", (req, res) => {
  res.send("Canteen Management API Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});