const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const nodemailer = require("nodemailer");

const app = express();
app.use(express.json());
app.use(cors());
app.use("/public", express.static("public"));

const storage = multer.diskStorage({
  destination: "./public/",
  filename: function (req, file, callback) {
    callback(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

const con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "visea-db"
});

con.connect(err => {
  if (err) {
    console.error("Error connecting to MySQL:", err);
    
  } else {
    console.log("Connected to MySQL");
  }
});


app.post("/api/checkemail", (req, res) => {
  const { email } = req.body;
  const sql = "SELECT * FROM users WHERE email = ?";
  con.query(sql, [email], (err, result) => {
    if (err) return res.status(500).json({ exists: false });
    res.json({ exists: result.length > 0 });
  });
});

//Register
app.post("/api/insert", (req, res) => {
  const { name, email, mobile, pass } = req.body;
  const checkEmail = "SELECT * FROM users WHERE email = ?";
  con.query(checkEmail, [email], (err, result) => {
    if (err) return res.status(500).json({ message: "Server error" });
    if (result.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }
    const insertSql = "INSERT INTO users (name, email, mobile, pass) VALUES (?, ?, ?, ?)";
    con.query(insertSql, [name, email, mobile, pass], (err, result) => {
      if (err) return res.status(400).json({ message: "Registration failed" });
      res.json({ message: "Registered successfully" });
    });
  });
});

//Login
app.post("/api/login", (req, res) => {
  const { email, pass } = req.body;
  const sql = "SELECT * FROM users WHERE email = ? AND pass = ?";
  con.query(sql, [email, pass], (err, result) => {
    if (err) return res.status(500).send("Error");
    if (result.length > 0) {
      res.json({ message: "Login successful", user: result[0] });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  });
});

//Forgot password 
app.post('/api/forgotpass', (req, res) => {
  const email = req.body.email;
  const sel = "SELECT * FROM users WHERE email = ?";
  con.query(sel, [email], (err, result) => {
    if (err) return res.status(500).send("Error");
    if (result.length > 0) {
      const userEmail = result[0].email;
      const pass = result[0].pass;

      const Smtp = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
          user: "ayushkapadia2006.3003@gmail.com",
          pass: "scssmcqowqzcqvvu"
        }
      });

      const message = {
        from: '"Viseas" <ayushkapadia2006.3003@gmail.com>',
        to: userEmail,
        subject: "Account Password",
        html: `<p>Hello ${userEmail},</p>
               <p>Your account password is: <h2>${pass}</h2></p>
               <p>Please keep it secure and do not share it with anyone.</p>`
      };

      Smtp.sendMail(message, (err, info) => {
        if (err) {
          console.error("Failed to send email:", err);
          return res.status(500).send("Failed to send email");
        }
        res.send("Email sent to your registered Email ID");
      });
    } else {
      res.status(404).json({ message: "Your Email ID is not Registered" });
    }
  });
});


app.post("/api/services", upload.single('serviceImage'), (req, res) => {
  const { serviceName, description, city, servicePrice } = req.body;
  const serviceImage = req.file ? req.file.filename : null;
  const sql = "INSERT INTO services (serviceName, description, city, serviceImage, servicePrice) VALUES (?, ?, ?, ?, ?)";
  con.query(sql, [serviceName, description, city, serviceImage, servicePrice], (err) => {
    if (err) {
      console.error("Failed to add service:", err);
      return res.status(400).json({ message: "Failed to add service" });
    }
    res.json({ message: "Service added successfully" });
  });
});


app.get("/api/services", (req, res) => {
  const sql = "SELECT * FROM services";
  con.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Failed to fetch services" });
    res.json(results);
  });
});


app.post("/api/savebooking", (req, res) => {
  const { destid, price, email } = req.body;

  const sql = "INSERT INTO booking (serviceId, servicePrice, bookingDate, email) VALUES (?, ?, NOW(), ?)";
  con.query(sql, [destid, price, email], (err) => {
    if (err) {
      console.error("Booking failed:", err);
      return res.status(500).json({ message: "Booking failed" });
    }

    // Send email confirmation
    if (email) {
      const Smtp = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
          user: "ayushkapadia2006.3003@gmail.com",
          pass: "scssmcqowqzcqvvu"
        }
      });

      const message = {
        from: "Viseas <ayushkapadia2006.3003@gmail.com>",
        to: email,
        subject: "Service Booking Confirmation",
        html: `<p>Dear Customer,</p>
               <p>Your service has been successfully booked.</p>
               <p>Service ID: ${destid}</p>
               <p>Price: ₹${price}</p>
               <p>Thank you for choosing Viseas.</p>`
      };

      Smtp.sendMail(message, (err, info) => {
        if (err) {
          console.error("Failed to send booking confirmation email:", err);
          
          return res.json({ message: "Booking successful, but failed to send confirmation email" });
        }
        return res.json({ message: "Booking successful. Confirmation email sent." });
      });
    } else {
      res.json({ message: "Booking successful" });
    }
  });
});


app.listen(1339, () => {
  console.log("Server running at http://localhost:1339");
});
