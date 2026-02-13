// Feed back page

import { useState } from "react";
import StarRating from "../components/StarRating";
import feedback from "../assets/images/feedback.jpg";

export default function Feedback() {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [rating, setRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (name && message && rating > 0) {
            alert("Feedback submitted successfully!");
            setName("");
            setMessage("");
            setRating(0);
            setSubmitted(false);
        }
    };

    return (
        <div className="container py-5">
            <div className="row align-items-center">

                {/* Left: Feedback Form */}
                <div className="col-md-6 mb-4 mb-md-0">
                    <h2 className="mb-4">Submit Your Feedback</h2>

                    <form className="card p-4 shadow" onSubmit={handleSubmit}>

                        {/* Name */}
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-person-fill"></i>
                            </span>
                            <input
                                type="text"
                                className={`form-control ${
                                    submitted && !name ? "is-invalid" : ""
                                }`}
                                placeholder="Your Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                            {submitted && !name && (
                                <div className="invalid-feedback">
                                    Name is required
                                </div>
                            )}
                        </div>

                        {/* Feedback */}
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-chat-text-fill"></i>
                            </span>
                            <textarea
                                className={`form-control ${
                                    submitted && !message ? "is-invalid" : ""
                                }`}
                                placeholder="Your Feedback"
                                rows="4"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            ></textarea>
                            {submitted && !message && (
                                <div className="invalid-feedback">
                                    Feedback is required
                                </div>
                            )}
                        </div>

                        {/* Rating */}
                        <label className="fw-bold mb-2">Rate Us</label>
                        <div
                            className={`mb-3 ${
                                submitted && rating === 0 ? "border border-danger rounded p-2" : ""
                            }`}
                        >
                            <StarRating rating={rating} setRating={setRating} />
                        </div>
                        {submitted && rating === 0 && (
                            <div className="text-danger small mb-2">
                                Please select a rating
                            </div>
                        )}

                        <button className="btn btn-primary w-100 mt-3">
                            Submit Feedback
                        </button>
                    </form>
                </div>

                {/* Right: Image */}
                <div className="col-md-6 text-center">
                    <img
                        src={feedback}
                        alt="Customer Feedback"
                        className="img-fluid rounded-4 shadow-sm"
                        style={{ maxHeight: "380px", objectFit: "contain" }}
                    />
                </div>

            </div>
        </div>
    );
}
