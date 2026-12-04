
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./pages/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Doctor from "./pages/Doctor";
import Patient from "./pages/Patient";

function App() {

    return (

        <BrowserRouter>

            <Routes>
                <Route path="/" element={
                    <>
                        <Navbar />
                        <Home />
                    </>
                } />

                <Route path="/about" element={
                    <>
                        <Navbar />
                        <About />
                    </>
                } />

                <Route path="/contact" element={
                    <>
                        <Navbar />
                        <Contact />
                    </>
                } />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/doctor" element={<Doctor />} />
                <Route path="/patient" element={<Patient />} />
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    );
}
export default App;
