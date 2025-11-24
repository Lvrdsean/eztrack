import React from "react";
import { Routes, Route } from "react-router-dom";
import LoginScreen from "./screens/login/LoginScreen";
import DashboardScreen from "@/screens/dashboard/DashboardScreen";

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<LoginScreen />} />
            <Route path="/dashboard" element={<DashboardScreen />} />
        </Routes>
    );
};

export default App;
