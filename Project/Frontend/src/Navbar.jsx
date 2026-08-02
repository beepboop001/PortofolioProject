import "./Navbar.css";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar__container">
                <Link to="/" className="navbar__logo">
                    Home
                </Link>

                <ul className="navbar__menu">

                    <li className="navbar__item">
                        <Link to="/home" className="navbar__links">
                            Dashboard
                        </Link>
                    </li>
                </ul>

                <div className="navbar__button">
                    <Link to="/" className="button">
                        Sign Up
                    </Link>
                </div>
            </div>
        </nav>
    );
}