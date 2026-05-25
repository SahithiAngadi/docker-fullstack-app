const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());

mongoose.connect("mongodb://mongo:27017/devopsdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
    res.send("Backend Running");
});

app.get("/api/message", (req, res) => {
    res.json({ message: "Hello from Backend API" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
