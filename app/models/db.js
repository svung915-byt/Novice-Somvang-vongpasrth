const mysql = require("mysql"); // นำเข้าโมดูล mysql
const dbConfig = require("../config/db.config.js");


// สร้างการเชื่อมต่อฐานข้อมูล
const connection = mysql.createConnection({
  host: dbConfig.HOST,
  user: dbConfig.USER,
  password: dbConfig.PASSWORD,
  database: dbConfig.DB
});

// เปิดการเชื่อมต่อ MySQL
connection.connect(error => {
  if (error) throw error;
  console.log("Successfully connected to the database.");
});

module.exports = connection; // ส่งออกอ็อบเจกต์การเชื่อมต่อ
