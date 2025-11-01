import { useState } from "react";
import "./App.css";
import "./assets/css/form.css";
import "./assets/css/table.css";
import Menu from "./components/common/Menu";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <>
      <h2>Human Resource Management</h2>
      <Menu />
      <AppRoutes />
    </>
  );
}

export default App;
