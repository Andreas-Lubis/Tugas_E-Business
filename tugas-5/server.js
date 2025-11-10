const express = require("express")
const mongoose = require("mongoose")
const hotel = require("./models/hotel")

const app = express();
app.use(express.json());

mongoose.connect("mongodb+srv://admin:admin@cluster0.swt5enb.mongodb.net/")
  .then(() => console.log("YATTAA"))
  .catch((err) => console.log("GAGAL BROW", err));

app.get("/hotels", async(req,res) =>{
  const hotels = await hotel.find();
  res.json(hotels);
});

app.listen(3000, () =>{
  console.log("berjalan di port 3000")
});

