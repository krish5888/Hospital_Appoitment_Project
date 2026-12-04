import { Link } from "react-router-dom";
function Home() {
    return (
        <>
            <section className="home-hero">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <span className="badge bg-primary mb-3">
                                Welcome to HealthCare
                            </span>
                            <h1>
                                Your Health, <span>Our Priority</span>
                            </h1>
                            <p>
                                Get the best medical care from experienced doctors.
                                Book your appointments online easily and take care
                                of your health with us.
                            </p>
                            <Link to="/login" className="btn btn-primary me-2">Book Appointment </Link>
                            <Link to="/about" className="btn btn-outline-primary">Learn More</Link>

                        </div>

                        <div className="col-md-6 text-center mt-4 mt-md-0">
                            <img src="/home1.jpg" alt="Healthcare professional" className="home-image"/>
                        </div>
                    </div>
                </div>
            </section>
            <section className="container py-5">
                <div className="text-center mb-5">
                    <h2>Our Medical Services</h2>
                    <p className="text-muted"> We provide quality healthcare services for everyone. </p>
                </div>
                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="service-card">
                            <div className="service-icon">🩺</div>
                            <h4>General Checkup</h4>
                            <p>
                                Regular health checkups to keep you healthy
                                and prevent medical problems.
                            </p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="service-card">
                            <div className="service-icon">❤️</div>
                            <h4>Cardiology</h4>
                            <p>
                                Professional heart care and consultation
                                from experienced specialists.
                            </p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="service-card">
                            <div className="service-icon">👨‍⚕️</div>
                            <h4>Expert Doctors</h4>
                            <p>
                                Connect with qualified doctors and get
                                the right medical guidance.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="why-section py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <img src="/home2.jpg" alt="Modern hospital" className="home-image" />
                        </div>
                        <div className="col-md-6 mt-4 mt-md-0">
                            <h2>Why Choose HealthCare?</h2>
                            <p className="text-muted">
                                We are committed to providing reliable,
                                affordable, and quality healthcare.
                            </p>
                            <ul className="home-features">
                                <li>Experienced and qualified doctors</li>
                                <li>Easy online appointment booking</li>
                                <li>Quick and convenient consultation</li>
                                <li>Patient appointment history</li>
                                <li>Friendly healthcare environment</li>
                            </ul>
                            <Link to="/about" className="btn btn-primary"> About Our Hospital </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container py-5">
                <div className="appointment-banner text-center">
                    <h2>Take Care of Your Health Today!</h2>
                    <p>
                        Book an appointment with our doctors.
                        Your health matters to us.
                    </p>
                    <Link to="/register" className="btn btn-light"> Get Started </Link>
                </div>
            </section>

            <footer className="main-footer">
                <div className="container text-center">
                   <h4>✚ HealthCare</h4>
                    <p>
                        Your Health, Our Priority.
                    </p>
                    <p className="mb-0">
                        © 2026 HealthCare Hospital. All Rights Reserved.
                    </p>
                </div>
            </footer>
        </>
    );
}
export default Home;
