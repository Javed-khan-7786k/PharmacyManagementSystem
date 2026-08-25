# 🏥 Life Care Medical Store — Pharmacy Management System

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green?logo=node.js)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-v18-blue?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-v5-purple?logo=vite)](https://vitejs.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v3-blue?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-brightgreen)](#license)

A modern, full-stack **Pharmacy & Medical Store Management System** built with the **MERN** stack (MongoDB, Express, React, Node.js), featuring a sleek **Enterprise Glassmorphism UI**, real-time synchronization via Socket.io, role-based access control, thermal receipt billing, inventory batch tracking, and comprehensive sales reporting.

---

## 🌟 Key Features

### 📊 Real-Time Analytics Dashboard
- Live sales metrics, today's revenue, total transactions, registered buyers, and low stock warnings.
- Real-time clock formatted in **IST (Asia/Kolkata)**.
- **Socket.io** integration for instant, page-less synchronization of stock updates and notifications.

### 🧾 POS & Billing System
- Fast item search with batch selection, barcode ready, and rack/shelf locations.
- Automatic tax (GST) and discount calculations.
- Multiple payment methods: **Cash**, **Card**, **UPI/Online**, and **Razorpay** checkout integration.
- Instant thermal receipt generation with print support (`react-to-print`).
- Automatic inventory stock deduction upon completed sales.

### 💊 Inventory & Medicine Management
- Full CRUD operations for medicines, batch tracking, expiry dates, and categories.
- Low-stock and expiry warnings automatically monitored via background cron jobs (`node-cron`).
- Bulk import and export of inventory data using **Excel (`.xlsx`)**.

### 👥 Patient / Buyer Records
- Manage customer profiles, purchase history, contact details, and outstanding balances.
- Link patient history directly with billing transactions and prescriptions.

### 📄 Prescription Management
- Upload prescription documents and images using **Multer**.
- Assign prescriptions to patients and doctors with status updates (Pending, Dispensed, Cancelled).

### 🚚 Supplier & Purchase Orders
- Maintain supplier directories and contact details.
- Create purchase orders for low-stock items.
- Automatically update medicine stock levels when purchase orders are marked as **Delivered**.

### 📈 Reports & Business Intelligence
- Revenue visualization charts powered by **Recharts**.
- Sales breakdowns, profit margins, inventory valuation, and transaction audit logs.
- Export sales and inventory reports to Excel/CSV.

### 🔒 Role-Based Access Control (RBAC)
- **Admin**: Complete system control including user management, supplier management, order approvals, reports, and store settings.
- **Receptionist**: Restricted view tailored for day-to-day operations (Dashboard, Buyers, Inventory View, Prescriptions, Billing).
- **JWT Authentication** with password hashing via `bcryptjs`.

### ⚙️ Customizable Store Branding
- Store name, address, GST details, tax rates, contact number, and currency symbol configurable from Admin Settings.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS + Custom Glassmorphism styles
- **Icons:** Lucide React
- **Charts:** Recharts
- **HTTP Client:** Axios
- **State & Utilities:** Formik, Yup, Day.js (IST support), SheetJS (`xlsx`), Socket.io-client

### Backend
- **Runtime:** Node.js + Express.js
- **Database:** MongoDB with Mongoose ORM
- **Authentication:** JWT (JSON Web Tokens) & `bcryptjs`
- **Real-Time:** Socket.io
- **File Uploads:** Multer
- **Cron Jobs:** `node-cron`
- **Payment Integration:** Razorpay SDK

---

## 📁 Project Structure

```text
Pharmacy/
├── client/                     # Frontend React + Vite app
│   ├── public/                 # Static public assets
│   ├── src/
│   │   ├── components/         # Reusable UI components (Sidebar, Header, Cards, Modals)
│   │   ├── context/            # Global Auth & Socket Context
│   │   ├── pages/              # Application Pages (Dashboard, Billing, Inventory, etc.)
│   │   ├── utils/              # API Client, Razorpay helper, IST Formatter
│   │   ├── App.jsx             # Routes & App Layout
│   │   └── main.jsx            # Entry point
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                     # Backend Express API Server
│   ├── src/
│   │   ├── config/             # Database connection setup
│   │   ├── controllers/        # Route controllers (Auth, Inventory, Billing, Reports, etc.)
│   │   ├── middleware/         # Auth JWT verification & role validation
│   │   ├── models/             # Mongoose Data Schemas
│   │   ├── routes/             # Express API Endpoints
│   │   ├── utils/              # Database Seeder & Cron jobs
│   │   └── server.js           # Server entry point & Socket.io setup
│   ├── uploads/                # Directory for prescription files
│   └── package.json
│
├── .gitignore                  # Git ignore rules (node_modules, .env, dist ignored)
├── package.json                # Root package.json with concurrent scripts
└── README.md                   # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have the following installed on your machine:
- **Node.js** (v18 or higher)
- **MongoDB** (Local instance running at `mongodb://127.0.0.1:27017` or MongoDB Atlas URI)
- **Git**

---

### 📥 Installation & Setup

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/Javed-khan-7786k/PharmacyManagementSystem.git
   cd PharmacyManagementSystem
   ```

2. **Install All Dependencies:**
   Run the unified install command from the root directory:
   ```bash
   npm run install:all
   ```
   *(This automatically installs root, client, and server dependencies)*

3. **Configure Environment Variables:**

   - **Server Environment (`server/.env`):**
     Create a `.env` file in the `server` folder (or copy from `server/.env.example`):
     ```env
     PORT=5000
     MONGODB_URI=mongodb://127.0.0.1:27017/lifecare
     JWT_SECRET=your_jwt_secret_key_here
     RAZORPAY_KEY_ID=your_razorpay_key_id
     RAZORPAY_KEY_SECRET=your_razorpay_key_secret
     ```

   - **Client Environment (`client/.env`):**
     Create a `.env` file in the `client` folder (or copy from `client/.env.example`):
     ```env
     VITE_API_URL=http://localhost:5000
     VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
     ```

4. **Seed Default Database Data:**
   To populate initial users, default settings, sample medicines, and suppliers:
   ```bash
   npm run seed
   ```

5. **Start Development Server:**
   Run both frontend and backend concurrently:
   ```bash
   npm run dev
   ```
   - Client App: `http://localhost:5173`
   - Server API: `http://localhost:5000`

---

## 🔑 Default Credentials

After running `npm run seed`, you can log in with the following default credentials:

| Role | Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Store Admin** | `admin@lifecare.com` | `admin123` | Full Access (All modules & settings) |
| **Receptionist** | `receptionist@lifecare.com` | `rec123` | POS Billing, Buyers, Inventory View, Prescriptions |

---

## 🔗 Main API Endpoints

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/auth/login` | `POST` | User login & JWT issuance |
| `/api/medicines` | `GET` / `POST` / `PUT` / `DELETE` | Inventory management & stock updates |
| `/api/bills` | `GET` / `POST` | Create invoice, process checkout & print |
| `/api/buyers` | `GET` / `POST` / `PUT` | Customer profiles & balance tracking |
| `/api/prescriptions` | `GET` / `POST` | Upload & manage medical prescriptions |
| `/api/suppliers` | `GET` / `POST` / `PUT` | Supplier details & contact info |
| `/api/orders` | `GET` / `POST` / `PUT` | Supplier purchase orders & stock fulfillment |
| `/api/reports/dashboard` | `GET` | Aggregated dashboard stats & sales analytics |
| `/api/settings` | `GET` / `PUT` | Store branding & tax configurations |

---

## 🛡️ Security & Privacy Notice

- `.env` files containing environment secrets and API keys are **ignored by Git** (`.gitignore`) and will **never** be pushed to GitHub.
- `node_modules` folders for both client and server are strictly excluded from source control.
- Passwords are securely hashed with **bcryptjs** before storage.

---

## 📄 License

This project is licensed under the **MIT License**.

---

### 👨‍💻 Developed for
**Life Care Medical Store**  
*Lotan Bazar, Siddharthnagar, UP, INDIA*
