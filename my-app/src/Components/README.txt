---

# 📘 React UI Components Project

A simple, responsive React project built using **Vite**, **React-Bootstrap**, and **Bootstrap Icons**.
It includes a modern **Navbar**, responsive **Card grid layout**, and a **Floating Label Form** component.

---

## 🚀 Features

* ✔️ React + Vite setup
* ✔️ Responsive **Bootstrap Navbar**
* ✔️ Reusable **Card Components**
* ✔️ Floating Label **Login Form**
* ✔️ Mobile-friendly grid layout
* ✔️ Clean and modern UI using React-Bootstrap

---

## 📂 Project Structure

```
📁 src
│── App.jsx
│── main.jsx
│── index.css
│── 📁 assets
│     ├── react.svg
│     ├── vite.svg
│     ├── image1.jpg
│── 📁 Components
      ├── Appbar.jsx
      ├── Mycard.jsx
      ├── Username.jsx
```

---

## 🛠️ Technologies Used

* **React**
* **Vite**
* **React-Bootstrap**
* **Bootstrap Icons**
* **CSS3**

---

## 📦 Installation & Setup

### 1️⃣ Clone the repository

```sh
git clone https://github.com/your-username/your-repository-name.git
```

### 2️⃣ Install dependencies

```sh
npm install
```

### 3️⃣ Start development server

```sh
npm run dev
```

---

## 🧩 Components Overview

### ⭐ **Appbar.jsx**

A responsive navbar built using **React-Bootstrap**:

```jsx
<Navbar bg="dark" data-bs-theme="dark">
  <Container>
    <Navbar.Brand href="#home">Navbar</Navbar.Brand>
    <Nav className="me-auto">
      <Nav.Link href="#Home">Home</Nav.Link>
      <Nav.Link href="#features">Features</Nav.Link>
      <Nav.Link href="#pricing">Pricing</Nav.Link>
    </Nav>
  </Container>
</Navbar>
```

---

### ⭐ **Mycard.jsx**

Displays a responsive card layout using images and Bootstrap columns.

Features:

* Grid layout using `<Row>` and `<Col>`
* Card with image, title, text, and button

---

### ⭐ **Username.jsx**

A floating label form with email and password input fields.

Features:

* FloatingLabel component
* Bootstrap Icons for input prefix icons
* Responsive layout

---

## 📱 Responsive Design

Bootstrap's grid system (`xs`, `sm`, `md`, `lg`, `xl`) ensures the layout works well on:

* Mobile
* Tablet
* Desktop

---

## 🔧 Dependencies Used

```
npm install react-bootstrap bootstrap
npm install bootstrap-icons
```

Add this in `main.jsx` or `index.css`:

```js
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
```

---

## 🖼️ Preview (Screenshots Optional)

📌 You can add screenshots here to show your navbar, cards, and form.

---

## 🙌 Author

**Kavin**
React UI project using Vite + React-Bootstrap.

---

