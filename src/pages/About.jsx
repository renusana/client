// About page

import mission from "../assets/images/mission.jpg";

export default function About() {
    return (
        <>
            {/* Section 1: About Intro */}
            <div className="container py-5">
                <div className="text-center">
                    <h2 className="mb-3">About Us</h2>
                    <p className="lead">
                        We help businesses grow by collecting and showcasing
                        real, honest customer feedback.
                    </p>
                </div>
            </div>

            {/* Section 2: Our Mission */}
            <div className="bg-light py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 mb-3 mb-md-0">
                            <h3>Our Mission</h3>
                            <p>
                                Our mission is to make customer feedback simple,
                                transparent, and impactful. We believe real
                                reviews build real trust.
                            </p>
                            <p>
                                With our platform, businesses can easily
                                collect, manage, and display feedback to
                                improve their services.
                            </p>
                            <p>
                                By turning customer voices into actionable insights,
                                we help companies strengthen relationships, enhance
                                user experience, and make smarter business decisions.
                            </p>
                        </div>

                        <div className="col-md-6 text-center">
                            <img src={mission} alt="mission image" className="rounded-4 img-fluid shadow-sm" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Section 3: Why Choose Us */}
            <div className="container py-5">
                <h3 className="text-center mb-4">Why Choose Us</h3>
                <div className="row text-center">
                    <div className="col-md-4 mb-3">
                        <i className="bi bi-emoji-smile fs-1 text-success mb-2"></i>
                        <h6>Easy to Use</h6>
                        <p className="small">
                            Simple interface designed for everyone.
                        </p>
                    </div>

                    <div className="col-md-4 mb-3">
                        <i className="bi bi-shield-check fs-1 text-primary mb-2"></i>
                        <h6>Trusted Feedback</h6>
                        <p className="small">
                            Collect genuine reviews from real customers.
                        </p>
                    </div>

                    <div className="col-md-4 mb-3">
                        <i className="bi bi-graph-up-arrow fs-1 text-warning mb-2"></i>
                        <h6>Grow Your Business</h6>
                        <p className="small">
                            Turn feedback into insights and growth.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
