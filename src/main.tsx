import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./css/index.css";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import { MovieProvider } from "./components/MovieContext"; // এই লাইনটি যোগ করুন

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MovieProvider>
      {" "}
      {/* ১. মুভি প্রোভাইডার এখানে দিন */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MovieProvider>
  </StrictMode>,
);
