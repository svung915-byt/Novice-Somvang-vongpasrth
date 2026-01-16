const sql = require("./db.js");

// Constructor สำหรับ Category
const Category = function(category) {
  this.name = category.name;
  this.description = category.description;
};

// ฟังก์ชันสำหรับเรียกข้อมูล Category ทั้งหมด
Category.getAll = result => {
  sql.query("SELECT * FROM categories", (err, res) => {
    if (err) {
      result(null, err);
      return;
    }
    result(null, res); // ส่งข้อมูล Category
  });
};

// Static method to create a new category
Category.create = (newCategory, result) => {
  sql.query("INSERT INTO categories SET ?", newCategory, (error, response) => {
    if (error) {
      result(error, null);
      return;
    }
    result(null, { id: response.insertId, ...newCategory });
  });
};

module.exports = Category;