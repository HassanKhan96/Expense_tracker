const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const mongoose = require("mongoose");
const userRoutes = require("./routes/userRoutes.js");
const expenseRoute = require("./routes/expenseRoute.js");
const logModel = require('./models/logModel.js');
// const orderRoute = require("./routes/orderRoute.js");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI, {})
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoD connection error:", err));

app.get("/version", (req, res) => res.send({ version: "1.0.0" }));

app.post("/logs", async (req, res) => {
  try {
    let message = req.body.message;
    let body = req.body.body;

    let newLog = new logModel({
      message,
      body
    });

    await newLog.save();

    res.send({ message: 'Errors Logs saved' })

  } catch (error) {
    res.status(500).send({
      message: 'Unable to log message'
    })
  }
})

app.use("/users", userRoutes);
app.use("/expense", expenseRoute);
// app.use("/order", orderRoute);

app.use("/uploads", express.static("uploads"));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
