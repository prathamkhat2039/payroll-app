const express = require("express");
const path = require("path");
const { readFile, writeFile } = require("./modules/fileHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// ================= DASHBOARD =================
app.get("/", async (req, res) => {
  const employees = await readFile();
  res.render("index", { employees });
});

// ================= ADD PAGE =================
app.get("/add", (req, res) => {
  res.render("add");
});

// ================= ADD EMPLOYEE =================
app.post("/add", async (req, res) => {
  const {
    name,
    gender,
    department,
    salary,
    day,
    month,
    year,
    image,
    notes
  } = req.body;

  if (!name || salary <= 0) {
    return res.send("Invalid Input");
  }

  const employees = await readFile();

  const newEmployee = {
    id: Date.now(),
    name,
    gender,
    department: Array.isArray(department) ? department : [department],
    salary: Number(salary),
    startDate: `${day} ${month} ${year}`,
    image,
    notes
  };

  employees.push(newEmployee);
  await writeFile(employees);

  res.redirect("/");
});

// ================= DELETE =================
app.get("/delete/:id", async (req, res) => {
  const employees = await readFile();
  const updated = employees.filter(emp => emp.id != req.params.id);
  await writeFile(updated);
  res.redirect("/");
});

// ================= START SERVER =================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});