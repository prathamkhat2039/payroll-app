# 💼 Employee Payroll System (EPS)

A server-side web application built using **Node.js, Express.js, and EJS** to manage employee records and calculate payroll dynamically.

---

## 📌 Project Overview

The Employee Payroll System allows users to:

- View all employees in a dashboard
- Add new employees
- Delete employees
- Store data in a JSON file
- Dynamically calculate tax and net salary

This project follows a modular architecture and demonstrates CRUD operations using server-side rendering.

---

## 🛠 Technologies Used

- Node.js
- Express.js
- EJS (Templating Engine)
- JavaScript
- HTML & CSS
- JSON (Local Database)
- Git & GitHub
- Render (Deployment)

---

## 📂 Folder Structure
payroll-app/
│ ├── modules/ │   └── fileHandler.js │ ├── public/ │   └── style.css │ ├── views/ │   ├── index.ejs │   ├── add.ejs │   └── edit.ejs │ ├── employees.json │ ├── server.js └── package.json
---
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
## ⚙️ How It Works

1. User opens the dashboard.
2. Server reads employee data from `employees.json`.
3. Data is passed to EJS templates.
4. EJS dynamically renders the employee table.
5. When adding an employee:
   - Form data is sent via POST request.
   - Server generates a unique ID using `Date.now()`.
   - Data is saved into JSON file.
6. Tax and Net Salary are calculated dynamically during rendering.

---

## 💰 Payroll Calculation
Tax = Basic Salary × 12% Net Salary = Basic Salary - Tax
-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
## 🚀 Installation Guide

Follow the steps below to run this project locally on your system.

---

### 🔹 1. Prerequisites

Make sure you have the following installed:

- Node.js (v14 or higher recommended)
- Git

Check versions using:
---

### 🔹 2. Clone the Repository

Clone the project from GitHub: https://github.com/prathamkhat2039/payroll-app
Navigate into the project directory:
---

### 🔹 3. Install Dependencies

Install all required packages:
npm install
This will install:
- Express
- EJS
- Other required node modules

---

### 🔹 4. Start the Server

Run the application using:
