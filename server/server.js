const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.static("public"));
app.use(express.json());

const dataPath = path.join(__dirname, "data.json");

app.post("/register", (req, res) => {
  const { name, roll, class: studentClass } = req.body;

  let data = [];

  // Check if data.json file exists and is not empty
  if (fs.existsSync(dataPath)) {
    const jsonData = fs.readFileSync(dataPath);
    if (jsonData.length > 0) {
      data = JSON.parse(jsonData);
    }
  }

  // Check for duplicate roll number
  const existing = data.find((student) => student.roll === roll);
  if (existing) {
    return res.status(409).json({ message: "Roll number already registered!" });
  }

  // Add new student
  data.push({ name, roll, class: studentClass });

  // Save updated data to file
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

  // Send success message
  res.json({ message: "Student registered successfully!" });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
