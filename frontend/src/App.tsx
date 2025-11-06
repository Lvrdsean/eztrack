import { Routes, Route } from "react-router-dom";
import Login from "./screens/login/LoginScreen";

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
        </Routes>
    );
};

export default App;
