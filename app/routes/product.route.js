// 1. ส่วนบนสุด: เพิ่มการนำเข้าไฟล์ middleware สำหรับเช็ค token
const auth = require('./authen.route'); 

module.exports = app => {
  const products = require("../controllers/product.controller.js");

  // 2. ส่วนของ Route: ใส่ตัวแปร auth ไว้ตรงกลาง ระหว่าง path และ controller
  // แบบนี้: app.get("ที่อยู่ API", ตัวเช็ค token, ตัวทำงานจริง);
  
  app.get("/products", auth, products.findAll);
  app.post("/products", auth, products.create);
  app.put("/products/:id", auth, products.update);
  app.delete("/products/:id", auth, products.delete);
};