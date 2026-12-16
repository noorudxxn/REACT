import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { getUsers, setCurrentUser } from "./storage";

function Login() {

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    function handleLogin(e) {

        e.preventDefault();

        const users = getUsers();

        const user = users.find(
            u =>
                u.username === username &&
                u.password === password
        );

        if (!user) {

            setErrorMessage("Invalid username or password");

            return;

        }

        setCurrentUser({
            username: user.username
        });

        setErrorMessage("");

        navigate("/home");

    }

    return (

        <div className="auth-container">

            <form className="auth-card" onSubmit={handleLogin}>

                <h2>Login</h2>

                <p>Welcome back to Linkify</p>

                {errorMessage && (
                    <p className="error">{errorMessage}</p>
                )}

                <label>Username</label>

                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    required
                />

                <label>Password</label>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                />

                <button type="submit">
                    Login
                </button>

                <p>
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </p>

            </form>

        </div>

    );

}

export default Login;