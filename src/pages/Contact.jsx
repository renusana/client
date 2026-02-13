// Contact page

import { useState } from "react";
import contact from "../assets/images/contact.webp";

export default function Contact() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (email && message) {
            alert("Message sent successfully!");
            setEmail("");
            setMessage("");
            setSubmitted(false);
        }
    };

    return (
        <div
            className="py-5"
            style={{
                backgroundImage: `linear-gradient(
            rgba(0, 0, 0, 0.5),
            rgba(0, 0, 0, 0.5)
        ), url(${contact})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "100vh",
            }}
        >
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <form
                            className="card p-4 shadow"
                            onSubmit={handleSubmit}
                        >
                            <h2 className="text-center mb-4">Contact Us</h2>

                            {/* Email */}
                            <div className="input-group mb-3">
                                <span className="input-group-text">
                                    <i className="bi bi-envelope-fill"></i>
                                </span>
                                <input
                                    type="email"
                                    className={`form-control ${submitted && !email ? "is-invalid" : ""
                                        }`}
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                />
                                {submitted && !email && (
                                    <div className="invalid-feedback">
                                        Email is required
                                    </div>
                                )}
                            </div>

                            {/* Message */}
                            <div className="input-group mb-3">
                                <span className="input-group-text">
                                    <i className="bi bi-chat-dots-fill"></i>
                                </span>
                                <textarea
                                    className={`form-control ${submitted && !message
                                            ? "is-invalid"
                                            : ""
                                        }`}
                                    placeholder="Message"
                                    rows="4"
                                    value={message}
                                    onChange={(e) =>
                                        setMessage(e.target.value)
                                    }
                                ></textarea>
                                {submitted && !message && (
                                    <div className="invalid-feedback">
                                        Message is required
                                    </div>
                                )}
                            </div>

                            <button className="btn btn-success w-100">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
