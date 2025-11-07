import { Routes, Route } from "react-router-dom";
import LoginScreen from "./screens/login/LoginScreen";
import React from "react";

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<LoginScreen />} />
        </Routes>
    );
};

export default App;
