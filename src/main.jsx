import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

// The admin panel lives at /admin and has no link on the public site
if (window.location.pathname.startsWith("/admin")) {
  // Keep the admin page out of search results
  document.querySelector('meta[name="robots"]').setAttribute("content", "noindex, nofollow");
  document.title = "Admin";
  import("./admin/Admin.jsx").then(m => root.render(<React.StrictMode><m.default /></React.StrictMode>));
} else {
  root.render(<React.StrictMode><App /></React.StrictMode>);
}
