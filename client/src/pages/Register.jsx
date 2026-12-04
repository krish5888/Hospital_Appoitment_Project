import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "",
        specialization: ""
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
                "http://localhost:5004/api/user",
                formData
            );
            setMessage(response.data.message);
            if (response.data.data) {
                setTimeout(() => {
                    navigate("/login");
                }, 1000);
            }
        }
        catch (error) {
            setMessage(
                error.response?.data?.message || "Server Error"
            );
        }
    };
    return (
        <div className="auth-page">
            <div className="card auth-card shadow">
                <div className="text-center mb-4">
                    <div className="hospital-icon">✚</div>
                    <h2>HealthCare</h2>
                    <p className="text-muted">
                        Create Your Account
                    </p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label>Full Name</label>
                        <input type="text" name="name" className="form-control" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />
                    </div>

                    <div className="mb-3">
                        <label>Email Address</label>
                        <input type="email"  name="email" className="form-control" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className="mb-3">
                       <label>Password</label>
                        <input type="password" name="password"  className="form-control"  placeholder="Create password"  value={formData.password} onChange={handleChange} required/>
                    </div>

                    <div className="mb-3">
                        <label>Select Role</label>

                        <select name="role" className="form-select" value={formData.role} onChange={handleChange} required>
                            <option value="">Choose Account Type</option>
                            <option value="doctor">Doctor</option>
                            <option value="patient">Patient</option>
                        </select>
                    </div>

                    {formData.role === "doctor" && (

                        <div className="mb-3">
                            <label>Specialization</label>

                            <input type="text" name="specialization" className="form-control" placeholder="e.g. Cardiologist" value={formData.specialization}  onChange={handleChange}required />
                        </div>

                    )}

                    <button type="submit" className="btn btn-primary w-100">
                        Create Account
                    </button>

                </form>

                {message && (
                    <div className="alert alert-info mt-3">
                        {message}
                    </div>
                )}

                <p className="text-center mt-4 mb-0">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </div>

        </div>

    );

}

export default Register;