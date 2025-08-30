import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleLogin(e) {
        e.preventDefault();
        setError("");

        try {
            const res = await axios.post("http://localhost:8080/auth/login", {
                username,
                password,
            });

            // save tokens in localStorage
            localStorage.setItem("accessToken", res.data.accessToken);
            localStorage.setItem("refreshToken", res.data.refreshToken);

            // redirect after login
            navigate("/"); // change to your protected page
        } catch (err) {
            console.error("Login failed", err);
            setError(
                err.response?.data?.message || "Login failed. Please try again."
            );
        }
    }

    function goToSignup() {
        navigate("/signup");
    }

    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleLogin}
                className="w-96 bg-white p-6 rounded-2xl shadow-lg space-y-4"
            >
                <h2 className="text-2xl font-bold text-center text-blue-600">Login</h2>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                {error && <div className="text-red-500 text-sm">{error}</div>}

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
                >
                    Login
                </button>

                <div className="text-center">
                    <p className="text-sm text-gray-600">Don’t have an account?</p>
                    <button
                        type="button"
                        onClick={goToSignup}
                        className="text-blue-500 hover:underline"
                    >
                        Sign up
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Login;
