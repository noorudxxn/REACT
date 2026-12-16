import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getUsers, saveUsers, setCurrentUser } from "./storage";

function Signup() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");

    const navigate = useNavigate();

    function handleSubmit(e) {

        e.preventDefault();

        if (password !== confirmPassword) {

            setError("Passwords do not match");

            return;

        }

        const users = getUsers();

        const existingUser = users.find(
            user => user.username === username
        );

        if (existingUser) {

            setError("Username already exists");

            return;

        }

        const newUser = {

            id: Date.now(),

            username: username,

            password: password

        };

        users.push(newUser);

        saveUsers(users);

        setCurrentUser({
            username: username
        });

        navigate("/");

    }

    return (

        <div className="auth-container">

            <form className="auth-card" onSubmit={handleSubmit}>

                <h2>Create Account</h2>

                <p>Register to start using Linkify</p>

                {error && <p className="error">{error}</p>}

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

                <label>Confirm Password</label>

                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm password"
                    required
                />

                <button type="submit">
                    Register
                </button>

                <p>
                    Already have an account?
                    <Link to="/"> Login</Link>
                </p>

            </form>

        </div>

    );

}

export default Signup;