// login page

import { useState } from "react";
import login from "../assets/images/login.png";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (email && password) {
            alert("Login successful!");
            setEmail("");
            setPassword("");
            setSubmitted(false);
        }
    };

    return (
        <div
            className="py-5"
            style={{
                background: "radial-gradient(circle at center, #58a5e3, #e6c94f)",
                minHeight: "100vh",
            }}
        >
            <div className="container">
                <div className="row align-items-center justify-content-center mt-5">

                    {/* Left: Login Form */}
                    <div className="col-md-5 mb-4 mb-md-0">
                        <form
                            className="card p-5 shadow bg-transparent"
                            onSubmit={handleSubmit}
                        >
                            <h2 className="text-center mb-4">Login</h2>

                            {/* Email */}
                            <div className="input-group mb-3">
                                <span className="input-group-text">
                                    <i className="bi bi-envelope"></i>
                                </span>
                                <input
                                    type="email"
                                    className={`form-control ${submitted && !email ? "is-invalid" : ""
                                        }`}
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                {submitted && !email && (
                                    <div className="invalid-feedback">
                                        Email is required
                                    </div>
                                )}
                            </div>

                            {/* Password */}
                            <div className="input-group mb-3">
                                <span className="input-group-text">
                                    <i className="bi bi-lock"></i>
                                </span>
                                <input
                                    type="password"
                                    className={`form-control ${submitted && !password
                                            ? "is-invalid"
                                            : ""
                                        }`}
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                />
                                {submitted && !password && (
                                    <div className="invalid-feedback">
                                        Password is required
                                    </div>
                                )}
                            </div>

                            <button className="btn btn-outline-primary w-100">
                                Login
                            </button>
                        </form>
                    </div>

                    {/* Right: Image */}
                    <div className="col-md-5 text-center d-none d-md-block">
                        <img
                            src={login}
                            alt="Login Illustration"
                            className="img-fluid"
                            style={{ maxHeight: "420px", objectFit: "contain" }}
                        />
                    </div>

                </div>
            </div>
        </div>
    );
}
