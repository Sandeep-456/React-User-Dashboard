# 🧑‍💻 User Dashboard

A responsive **User Dashboard** built with **React + Vite + Tailwind CSS** as part of the Forty4 Tech frontend assignment.  
This app fetches user data from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/users), displays it in a dashboard, allows searching/filtering, viewing details, and adding new users.

---

## ✨ Features

- 📋 **Dashboard Page**

  - Fetch and display users from API
  - Search and filter by name/email
  - Responsive grid layout

- 🔍 **User Details Page**

  - View detailed user info (email, phone, website, company, address)

- ➕ **Add User Form**

  - Add a new user (optimistically updates UI)
  - Validations included

- 🎨 **Responsive UI**

  - Tailwind CSS for mobile-friendly design

- ⚡ **Modern Stack**
  - React + Vite for fast dev experience
  - Context API for global state management
  - Axios for API calls
  - React Router v6 for navigation

---

## 🛠️ Tech Stack

- **Frontend:** React (Vite), TailwindCSS
- **Routing:** React Router v6
- **State Management:** React Context API
- **HTTP Client:** Axios
- **API:** JSONPlaceholder (fake REST API)

---

## 🚀 Getting Started

### 1️⃣ Clone the repo

```bash
git clone https://github.com/your-username/user-dashboard.git
cd user-dashboard
```

### 1️⃣ Install dependencies:

npm install

### 3️⃣ Run development server:

npm run dev

App will run at: http://localhost:5173

### 4️⃣ Build for production

npm run build

### 📂 Folder Structure

src/
├── api/ # API service (axios)
├── components/ # Reusable UI components
├── context/ # UserContext (global state)
├── pages/ # Dashboard & User Details pages
├── App.jsx # Root component with routes
├── main.jsx # App entry point
└── index.css # Tailwind styles

### 📸 Screenshots

### Dashboard

![Dashboard](./screenshots/dashboard.png)

### User Details

![User Details](./screenshots/userDetails.png)

### Mobile-view

![Add User](./screenshots/dashboard-mobile-view.png)

### 🌍 Deployment:

👉 Live Demo:
