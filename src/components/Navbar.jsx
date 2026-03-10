import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">

                <Link className="navbar-brand" to="/">
                    Movie Library
                </Link>

                <div>
                    <Link className="nav-link text-white d-inline" to="/">
                        Fav-Movies
                    </Link>

                    <Link className="nav-link text-white d-inline" to="/search">
                        Search
                    </Link>

                    <Link className="nav-link text-white  d-inline" to="/profile">
                        Profile
                    </Link>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;