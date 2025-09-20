import { Navigate, Route, Routes } from "react-router-dom";
import "./core/styles/global.scss";
import MainPage from "./Pages/MainPage";

function App() {
    return (
        <>
            <Routes>
                <Route path="/room/:roomId" element={<MainPage />} />
                <Route
                    path="/"
                    element={
                        <Navigate to={`/room/f${(+new Date()).toString(16)}`} />
                    }
                />
            </Routes>
        </>
    );
}

export default App;
