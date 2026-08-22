import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { user_register } from "../services/api.js";
import "./register.css";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const result = await user_register(name, email, password);
            const data = await result.json();

            if (!result.ok) {
                throw new Error(data.message);
            }

            console.log("Registration successful");

            // Store email for OTP verification
            sessionStorage.setItem("verification_email", email);

            // Go to OTP page
            navigate("/otp");

        } catch (error) {
            console.log("Registration failed:", error);
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            {/* Header */}
            <header className="register-header">

                <button
                    className="back-button"
                    onClick={() => window.history.back()}
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <h1 className="logo">
                    URBANOVA
                </h1>

                <div className="header-space"></div>

            </header>

            {/* Main */}
            <main className="register-main">

                <div className="register-container">

                    {/* Heading */}
                    <div className="register-heading">

                        <p className="register-welcome">
                            Welcome
                        </p>

                        <h2 className="register-title">
                            Create Account
                        </h2>

                        <p className="register-subtitle">
                            Join us and discover your style.
                        </p>

                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="register-form"
                    >

                        {/* Name */}
                        <div className="form-group">

                            <label className="form-label">
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                                required
                                className="form-input"
                            />

                        </div>

                        {/* Email */}
                        <div className="form-group">

                            <label className="form-label">
                                Email
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="form-input"
                            />

                        </div>

                        {/* Password */}
                        <div className="form-group">

                            <label className="form-label">
                                Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a password"
                                required
                                className="form-input"
                            />

                        </div>

                        {/* Message */}
                        {message && (
                            <p className="register-message">
                                {message}
                            </p>
                        )}

                        {/* Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="register-button"
                        >

                            <span>
                                {loading
                                    ? "Creating Account..."
                                    : "Create Account"}
                            </span>

                            {!loading && (
                                <ArrowRight
                                    size={18}
                                    className="arrow-icon"
                                />
                            )}

                        </button>

                    </form>

                    {/* Login */}
                    <div className="login-section">

                        <p className="login-text">
                            Already have an account?
                        </p>

                        <button
                            onClick={() => window.location.href = "/login"}
                            className="login-button"
                        >
                            Sign in
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}

export default Register;