import { Link, useNavigate } from "react-router-dom";

import { getCurrentUser, logoutUser } from "./storage";

function Navbar() {

    const user = getCurrentUser();

    const navigate = useNavigate();

    function handleLogout() {

        logoutUser();

        navigate("/");

    }

    return (

        <nav className="navbar">

            <h2>
                <Link to="/home">Linkify</Link>
            </h2>

            <div className="nav-links">

                {user ? (

                    <>

                        <span>Welcome, {user.username}</span>

                        <Link to="/home">Dashboard</Link>

                        <button onClick={handleLogout}>
                            Logout
                        </button>

                    </>

                ) : (

                    <>

                        <Link to="/">Login</Link>

                        <Link to="/register">Signup</Link>

                    </>

                )}

            </div>

        </nav>

    );

}

export default Navbar;