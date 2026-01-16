const Product = require("../models/product.model.js"); // นำเข้า Product Model

//
// ==========================
//   ฟังก์ชันดึงสินค้าทั้งหมด
// ==========================
// ใช้สำหรับเรียกดูข้อมูลสินค้าทั้งหมดจากฐานข้อมูล
// ใช้กับ Route: GET /products
//
exports.findAll = (req, res) => {
  Product.getAll((err, data) => { // เรียกใช้ฟังก์ชันจาก Model
    if (err) {
      // กรณีเกิด error เช่น DB ล่ม, query ผิด
      res.status(500).send({
        message: err.message || "Error fetch products"
      });
    } else {
      // ส่งข้อมูลสินค้า (array) กลับไปให้ client
      res.send(data);
    }
  });
};


//
// ==========================
//      ฟังก์ชันเพิ่มสินค้าใหม่
// ==========================
// ใช้สำหรับสร้างสินค้าใหม่ลงในฐานข้อมูล
// ใช้กับ Route: POST /products
//
exports.create = (req, res) => {
  // ตรวจสอบข้อมูลจาก client ว่าครบไหม
  if (! req.body.pro_name || !req.body.price || !req.body.cat_id) {
    res.status(400).send({ 
      message: "Product name, price, and category ID cannot be empty!" 
    });
    return;
  }

  // สร้าง Object ของสินค้าใหม่
  const newProduct = new Product({
    pro_name: req.body.pro_name,
    price: req.body.price,
    cat_id: req.body.cat_id
  });

  // บันทึกลงฐานข้อมูลผ่าน Model
  Product.create(newProduct, (error, data) => {
    if (error) {
      res.status(500).send({ 
        message: error.message || "Some error occurred while creating the product." 
      });
    } else {
      // ส่งข้อมูลสินค้าที่สร้างใหม่กลับไป
      res.status(201).send(data);
    }
  });
};


//
// ==========================
//      ฟังก์ชันแก้ไขสินค้า
// ==========================
// ใช้สำหรับแก้ไขข้อมูลสินค้า (แก้ชื่อ, ราคา, cat_id)
// ใช้กับ Route: PUT /products/:id
//
exports.update = (req, res) => { // req ຂໍ້ມູນທີ່ client ສົ່ງມາ//res ຂໍ້ມູນທີ່ server ຈະສົ່ງກັບໄປ

  // เช็คว่ามีข้อมูลส่งมาไหม
  if (!req.body) {
    res.status(400).send({ message: "Data to update cannot be empty!" });
    return;
  }

  // อัปเดตสินค้าในฐานข้อมูล
  Product.updateById(req.params.id, req.body, (error, data) => { //ເອີ້້ນໂມເດວເພື່ອອັບເດດຂໍ້ມ
    if (error) {
      if (error.kind === "not_found") {
        // ถ้า id ไม่ตรงกับสินค้าใดเลย
        res.status(404).send({ 
          message: `Product with id ${req.params.id} not found.` 
        });
      } else {
        // error อื่นๆ จาก DB
        res.status(500).send({ 
          message: `Error updating product with id ${req.params.id}` 
        });
      }
    } else {
      // ส่งข้อมูลสินค้าที่อัปเดตแล้วกลับ
      res.send(data);
    }
  });
};


//
// ==========================
//        ฟังก์ชันลบสินค้า
// ==========================
// ใช้สำหรับลบสินค้าออกจากฐานข้อมูลตาม ID
// ใช้กับ Route: DELETE /products/:id
//
exports.delete = (req, res) => {
  Product.remove(req.params.id, (error, data) => {
    if (error) {
      if (error.kind === "not_found") {
        // ไม่มีสินค้าตาม id ที่ส่งมา
        res.status(404).send({ 
          message: `Product with id ${req.params.id} not found.` 
        });
      } else {
        // error อื่นๆ จาก DB เช่น foreign key
        res.status(500).send({ 
          message: `Could not delete product with id ${req.params.id}` 
        });
      }
    } else {
      // ลบสำเร็จ
      res.send({ message: "Product was deleted successfully!" });
    }

  });
};
