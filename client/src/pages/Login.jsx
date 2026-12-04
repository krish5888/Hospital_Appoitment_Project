import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:5004/api/user/login",
                formData
            );

            setMessage(response.data.message);

            if (response.data.data) {

                const user = response.data.data;

                localStorage.setItem("user", JSON.stringify(user));

                if (user.role === "doctor") {
                    navigate("/doctor");
                }
                else if (user.role === "patient") {
                    navigate("/patient");
                }

            }

        }
        catch (error) {
            setMessage(error.response?.data?.message || "Server Error");
        }
    };

    return (

        <div className="auth-page">

            <div className="card auth-card shadow">

                <div className="text-center mb-4">

                    <div className="hospital-icon">✚</div>

                    <h2>HealthCare</h2>

                    <p className="text-muted">
                        Hospital Appointment Management System
                    </p>

                </div>

                <h4 className="text-center mb-4">Welcome Back!</h4>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label>Email Address</label>
                        <input type="email" name="email" className="form-control" placeholder="Enter your email" value={formData.email} onChange={handleChange} required/>
                    </div>

                    <div className="mb-4">
                        <label>Password</label>
                        <input type="password" name="password" className="form-control" placeholder="Enter your password" value={formData.password} onChange={handleChange} required/>
                    </div>

                    <button type="submit" className="btn btn-primary w-100"> Login </button>
                </form>
                {message && (
                    <div className="alert alert-info mt-3"> {message} </div>
                )}

                <p className="text-center mt-4 mb-0">
                    Don't have an account? <Link to="/register">Register Now</Link>
                </p>

            </div>

        </div>

    );
}

export default Login;