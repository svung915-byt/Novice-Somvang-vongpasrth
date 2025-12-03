const express = require("express");
const bodyParser = require("body-parser");

const app = express();

// Parse requests of content-type: application/json
app.use(bodyParser.json());

// Parse requests of content-type: application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));

// Simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to bezkoder application." });
});

// ส่วนของ Route ที่จะเพิ่ม
require("./app/routes/product.route.js")(app);

// Set port, listen for requests
app.listen(3000, () => {
  console.log("Server is running on port 3000.");
});
