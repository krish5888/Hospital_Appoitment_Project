
import { useState } from "react";

function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [success, setSuccess] = useState("");

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        setSuccess("Thank you! Your message has been submitted.");

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });

    };

    return (

        <>
            <section className="page-banner">
                <div className="container text-center">
                    <h1>Contact Us</h1>
                    <p>
                        We are always ready to help you.
                    </p>
                </div>
            </section>


            <section className="container py-5">
                <div className="text-center mb-5">
                    <h2>Get In Touch</h2>
                    <p className="text-muted">
                        Contact us for any questions or assistance.
                    </p>
                </div>

                <div className="row g-4">
                    <div className="col-md-5">
                        <div className="contact-info">
                            <h3>Contact Information</h3>
                            <p className="text-muted">
                                Feel free to contact us using the
                                information below.
                            </p>

                            <div className="contact-item">
                                <span>📍</span>
                                <div>
                                    <h5>Address</h5>
                                    <p>Ahmedabad, Gujarat, India</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <span>📞</span>
                                <div>
                                    <h5>Phone</h5>
                                    <p>+91 98765 43210</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <span>✉️</span>
                                <div>
                                    <h5>Email</h5>
                                    <p>healthcare@example.com</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <span>🕒</span>
                                <div>
                                    <h5>Working Hours</h5>
                                    <p>Monday - Saturday: 9 AM - 6 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-7">
                        <div className="contact-form shadow-sm">
                            <h3>Send Us a Message</h3>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label>Your Name</label>
                                    <input type="text" name="name" className="form-control" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />
                                </div>

                                <div className="mb-3">
                                    <label>Email Address</label>
                                    <input type="email" name="email" className="form-control" placeholder="Enter your email" value={formData.email} onChange={handleChange} required/>
                                </div>

                                   <div className="mb-3">
                                    <label>Subject</label>
                                    <input type="text" name="subject" className="form-control" placeholder="Enter subject" value={formData.subject} onChange={handleChange} required />
                                </div>

                                <div className="mb-3">
                                    <label>Message</label>
                                    <textarea name="message" className="form-control" rows="5" placeholder="Write your message" value={formData.message} onChange={handleChange} required/>
                                </div>

                                <button type="submit" className="btn btn-primary w-100">Send Message</button>
                            </form>

                            {success && (
                                <div className="alert alert-success mt-3">
                                    {success}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <footer className="main-footer">
                <div className="container text-center">
                    <h4>✚ HealthCare</h4>
                    <p>Your Health, Our Priority.</p>
                    <p className="mb-0">
                        © 2026 HealthCare Hospital. All Rights Reserved.
                    </p>
                </div>
            </footer>
        </>
    );
}

export default Contact;
