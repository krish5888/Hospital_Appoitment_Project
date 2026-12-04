
import { Link } from "react-router-dom";

function About() {

    return (

        <>
            <section className="page-banner">
                <div className="container text-center">
                    <h1>About Our Hospital</h1>
                    <p>
                        Providing quality healthcare with care and compassion.
                    </p>
                </div>
            </section>
            <section className="container py-5">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <img src="/about.jpg" alt="Hospital building" className="about-image"/>
                    </div>
                    <div className="col-md-6 mt-4 mt-md-0">
                        <h2>Welcome to HealthCare Hospital</h2>
                        <p className="text-muted">
                            HealthCare is a modern hospital appointment
                            management system designed to make healthcare
                            services easier and more accessible.
                        </p>

                        <p className="text-muted">
                            Our platform helps patients find doctors,
                            check available appointment slots, and book
                            appointments online. Doctors can manage their
                            availability and view patient appointments.
                        </p>

                        <p className="text-muted">
                            We believe that quality healthcare should be
                            simple, convenient, and accessible to everyone.
                        </p>
                        <Link to="/register" className="btn btn-primary">Join Us</Link>
                    </div>
                </div>
            </section>

            <section className="why-section py-5">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2>Our Mission & Vision</h2>
                        <p className="text-muted">
                            Our commitment towards better healthcare.
                        </p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="service-card">
                                <div className="service-icon">🎯</div>
                                <h3>Our Mission</h3>
                                <p>
                                    To provide accessible, affordable, and
                                    quality healthcare services through
                                    professional medical care and technology.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="service-card">
                                <div className="service-icon">🌟</div>
                                <h3>Our Vision</h3>
                                <p>
                                    To become a trusted healthcare platform
                                    where every patient can easily connect
                                    with the right medical professional.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container py-5">
                <h2 className="text-center mb-5">Our Facilities</h2>
                <div className="row g-4">
                    <div className="col-md-3 col-6">
                        <div className="facility-card">
                            <h2>👨‍⚕️</h2>
                            <h5>Expert Doctors</h5>
                        </div>
                    </div>
                    <div className="col-md-3 col-6">
                        <div className="facility-card">
                            <h2>📅</h2>
                            <h5>Online Booking</h5>
                        </div>
                    </div>

                    <div className="col-md-3 col-6">
                        <div className="facility-card">
                            <h2>🏥</h2>
                            <h5>Modern Facilities</h5>
                        </div>
                    </div>

                    <div className="col-md-3 col-6">
                        <div className="facility-card">
                            <h2>❤️</h2>
                            <h5>Patient Care</h5>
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
export default About;
