const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

const { redirectUrl } = require("./controllers/urlControllers");

app.use(express.json());            // because Express cannot understand JSON automatically.
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("DB Connected"))
    .catch(err => console.log(err));


// Add prefix to all routes in urlRoutes.js for better organisation
app.use("/api/url", require("./routes/urlRoutes"));

app.get("/:code", redirectUrl);

app.listen(5000, () => {
    console.log("Server running");
});