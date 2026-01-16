const mysql = require("mysql");
// นำเข้า dotenv เพื่อให้อ่านค่าจากไฟล์ .env ได้
require("dotenv").config();

// สร้างการเชื่อมต่อโดยใช้ค่าจาก process.env
const connection = mysql.createConnection({
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DB
});

// เปิดการเชื่อมต่อ
connection.connect(error => {
    if (error) {
        console.error("Error connecting to the database: ", error);
        return;
    }
    console.log("Successfully connected to the database via Environment Variables.");
});

module.exports = connection;