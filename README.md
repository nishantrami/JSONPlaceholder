# 📊 JSONPlaceholder Explorer Dashboard

A dynamic, fully responsive Admin Explorer Dashboard built with **React**, **Vite**, **Tailwind CSS v4**, **Axios**, and **React Router DOM**. This application serves as a client-side interface for consuming mock data from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/). It allows users to browse, search, and inspect resources such as Users, Posts, Comments, Albums, Photos, and Todos.

---

## 🚀 Features

The dashboard provides structured views and detailing interfaces for all core JSONPlaceholder API resources:

- **📮 Posts Explorer**: Displays a list of all posts with interactive tables. Provides direct navigation links to:
  - Detailed Post view (User ID, Post ID, Title, Body).
  - Detailed Comment view (Post ID, Comment ID, Name, Email, Body).
- **📋 Todo Tracker**: A tabular layout displaying user tasks/todos along with completion status badges.
- **💬 Comments Directory**: Browse comments with associated Post IDs, user names, emails, and content bodies.
- **🎵 Album Explorer**: Visual list of user-created albums.
- **🖼️ Photo Gallery**: Displays cataloged photo metadata including titles, URLs, and thumbnails.
- **👥 User Directory**: Fully detailed listing of users, including basic information, contact details, and precise geographical and address coordinates.
- **⚡ TodoApi (Axios Custom)**: An alternative Todo interface using Axios as the request client, fetching real-time data from the JSONPlaceholder server.

---

## 🛠️ Technology Stack

| Technology | Purpose | Key Dependency / Plugin |
| :--- | :--- | :--- |
| **React (v19)** | UI Layer & State Management | `react`, `react-dom` |
| **Vite (v8)** | Build Tooling & HMR Dev Server | `@vitejs/plugin-react` |
| **Tailwind CSS (v4)** | Modern Utility-First Styling | `@tailwindcss/vite` |
| **React Router (v6)** | Client-Side Routing | `react-router-dom` |
| **Axios** | HTTP Request Client | `axios` |
| **ESLint** | Code Linting & Formatting | `eslint`, `@eslint/js` |

---

## 📁 Directory Structure

Here is a look at the file organization within the `src` directory:

```text
src/
├── component/
│   ├── Header.jsx           # Main Navigation Bar using React Router Links
│   └── Header.css           # Header-specific navigation styling
├── page/
│   ├── Album.jsx            # Album listing view
│   ├── Comments.jsx         # Comments directory view
│   ├── Commentsdetails.jsx  # Individual Comment Detail inspector
│   ├── Commentsdetails.css  # Details page custom table formatting
│   ├── Home.jsx             # Todo lists fetched using Axios
│   ├── Photo.jsx            # Photos catalog layout
│   ├── Postdetails.jsx      # Individual Post Detail inspector
│   ├── Posts.jsx            # Root Post explorer dashboard
│   ├── SubChild.jsx         # Child component rendering auxiliary props
│   ├── Todo.jsx             # User Todos listing
│   └── User.jsx             # User directory with full addresses
├── App.jsx                  # Root App component routing definition
├── App.css                  # Global application styling
├── index.css                # Base stylesheet importing Tailwind directives
└── main.jsx                 # Application entry point rendering the React DOM
```

---

## ⚙️ Project Setup

Follow these steps to run the application locally on your machine.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ is recommended).

### 1. Clone & Navigate

```bash
cd API
```

### 2. Install Dependencies

Install all project dependencies using npm:

```bash
npm install
```

### 3. Run Development Server

Launch the Vite dev server with Hot Module Replacement (HMR):

```bash
npm run dev
```

*By default, the server will run on [http://localhost:5173](http://localhost:5173).*

### 4. Build for Production

Compile and optimize the project files for production deployment:

```bash
npm run build
```

The output build files will be generated in the `dist/` directory.

### 5. Preview Production Build

Preview the built application locally to verify production configurations:

```bash
npm run preview
```

---

## 🔗 Routing Architecture

The application utilizes `<Routes>` and `<Route>` from `react-router-dom` to coordinate views:

| Route Path | Component / View | Description |
| :--- | :--- | :--- |
| `/` | `Posts.jsx` | Main dashboard displaying all posts (Default view) |
| `/posts/:id` | `Postdetails.jsx` | Inspect specific post using dynamic `id` parameter |
| `/todo` | `Todo.jsx` | Browse all user todos |
| `/comments` | `Comments.jsx` | Browse comments list |
| `/album` | `Album.jsx` | Browse albums list |
| `/photo` | `Photo.jsx` | Inspect photos list |
| `/user` | `User.jsx` | User profile list directory |
| `/home` | `Home.jsx` | Alternative Axios-based Todo dashboard |
| `/comments/:id` | `Commentsdetails.jsx` | Inspect specific comment details |

---

## 📄 License

This project is open-source and available under the MIT License.
