
import { Link, NavLink } from "react-router-dom";

function Navbar() {

    return (

        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">

            <div className="container">

                <Link className="navbar-brand fw-bold text-primary" to="/">
                    ✚ HealthCare
                </Link>

                <button  className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMenu" >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarMenu">

                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/"> Home</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/about"> About </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/contact"> Contact </NavLink>
                        </li>

                        <li className="nav-item ms-lg-3">
                            <Link to="/login" className="btn btn-outline-primary"> Login </Link>
                        </li>

                        <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                            <Link to="/register" className="btn btn-primary"> Register </Link>
                        </li>

                    </ul>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;
