import React from "react";
import { Route, Routes } from "react-router-dom";
import ManagePage from "../pages/ManagePage";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import UserView from "../components/main/user/UserView";
import UserAdd from "../components/main/user/UserAdd";
import UserEdit from "../components/main/user/UserEdit";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/manage" element={<ManagePage />}></Route>

      <Route path="/user/view/:id" element={<UserView />} />
      <Route path="/user/add" element={<UserAdd />} />
      <Route path="/user/edit/:id" element={<UserEdit />} />

      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  );
};

export default AppRoutes;
