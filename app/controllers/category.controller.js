const Category = require("../models/category.model.js");

// ฟังก์ชันดึง Category ทั้งหมด
exports.findAll = (req, res) => {
  Category.getAll((err, data) => {
    if (err) {
      res.status(500).send({
        message: err.message || "Error fetching categories"
      });
    } else {
      res.send(data);
    }
  });
};

// ฟังก์ชันเพิ่ม Category
exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({
      message: "Category name cannot be empty!"
    });
    return;
  }

  const newCategory = new Category({
    name: req.body.name,
    description: req.body.description
  });

  Category.create(newCategory, (error, data) => {
    if (error) {
      res.status(500).send({
        message: error.message || "Some error occurred while creating the category."
      });
    } else {
      res.status(201).send(data);
    }
  });
};