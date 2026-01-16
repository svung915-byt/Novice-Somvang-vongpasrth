module.exports = app => {
  const products = require("../controllers/product.controller.js"); // ✅ แก้ตรงนี้

  app.get("/category", products.findAll);
  app.post("/category", products.create);
  app.put("/category/:id", products.update);
  app.delete("/category/:id", products.delete);
};
