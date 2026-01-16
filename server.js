const express = require("express");//express ເປັນເຄື່ຶອງມືໃນການສ້າງເວັບເຊີບເວີ ເອພີໄອ
const bodyParser = require("body-parser");//ເປັງຂໍ້ມູນຈາກຜູ້ໃຊງານທີ່ສົ່ງມາໃນຮູບແບບ httpbodyໄປເປັນreq.body
// const cors = require("cors") ເພື່ອອະນຸຍາດໃຫ້ເວັບໄຊ້ຈາກ domain name ອື່ນເຂົ້າເຖີງ api ຂອງເຮົາ
const app = express(); 

// Parse requests of content-type: application/json
app.use(bodyParser.json());

// Parse requests of content-type: application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));

// Simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to my API" });
});

// ส่วนของ Route ที่จะเพิ่ม
require("./app/routes/product.route.js")(app);
require("./app/routes/category.route.js")(app); // เพิ่ม Route ของ Category
require("./app/routes/user.route.js")(app);
// Set port, listen for requests
app.listen(3002, () => {
  console.log("Server is running on port 3000.");
});


