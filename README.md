# 📦 Node.js Backend Task – Order Management System

This is a simple **Order Management System** built using **Node.js** and **Express.js**.  
It provides APIs for managing **Products** and **Orders**, including dynamic order status tracking (placed, out for delivery, delivered, refund requested, etc).

---

## 🚀 Features

- ✅ Product Management (Add & List Products)
- ✅ Place an Order for Products
- ✅ Track Order Status dynamically based on `createdAt` timestamp and business logic
- ✅ Refund / Return workflow support
- ✅ MongoDB (via Mongoose ODM) for persistence

---

## 🛠️ Tech Stack

- **Node.js** (Express.js)
- **MongoDB** with Mongoose
- **dotenv** for environment configs
- **nodemon** for development

---

## ⚙️ Installation & Setup

### ✅ Prerequisites

- **Node.js** v21+
- **MongoDB** running locally or on Atlas

### 1. Clone the Repository

```bash
git clone https://github.com/santrajyadav196/order-management-backend.git
cd order-management-backend
```

### 2. Navigate to the respective project directory

```bash
cd order-management-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the server

#### 🔧 Development Mode (with auto-reload using nodemon):

```bash
npm run dev
```

#### 🚀 Production Mode:

```bash
npm start
```

The server will run at: [http://localhost:5000](http://localhost:5000)

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👨‍💻 Author

Developed by **Santraj Yadav**

GitHub: [@santrajyadav196](https://github.com/santrajyadav196)

---
