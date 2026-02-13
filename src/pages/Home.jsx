// Home page

import clientimg from "../assets/images/clientimg.jpg";

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <div className="container py-5 bg-warning-subtle">
                <div className="row align-items-center">

                    {/* Left Image */}
                    <div className="col-md-6 mb-4 mb-md-0 text-center">
                        <img
                            src={clientimg}
                            alt="Client Feedback"
                            className="img-fluid"
                            style={{ maxHeight: "350px", objectFit: "contain" }}
                        />
                    </div>

                    {/* Right Content */}
                    <div className="col-md-6">
                        <h1 className="fw-bold mb-3">
                            Client Feedback Platform
                        </h1>
                        <p className="lead mb-4">
                            Collect, manage, and showcase real customer feedback to
                            build trust and grow your business.
                        </p>

                        <div className="d-flex gap-3">
                            <button className="btn btn-primary btn-lg">
                                Get Started
                            </button>
                            <button className="btn btn-outline-secondary btn-lg">
                                View Demo
                            </button>
                        </div>
                    </div>

                </div>
            </div>


            {/* Features Section */}
            <div className="container py-5">
                <h2 className="text-center mb-4">Platform Features</h2>
                <div className="row text-center">
                    <div className="col-md-4 mb-4">
                        <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <i className="bi bi-chat-dots fs-1 text-primary mb-3"></i>
                                <h5 className="card-title">Collect Feedback</h5>
                                <p className="card-text">
                                    Gather honest customer feedback using easy-to-share forms.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mb-4">
                        <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <i className="bi bi-bar-chart fs-1 text-success mb-3"></i>
                                <h5 className="card-title">Analyze Insights</h5>
                                <p className="card-text">
                                    Understand customer satisfaction with clear insights.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mb-4">
                        <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <i className="bi bi-star-fill fs-1 text-warning mb-3"></i>
                                <h5 className="card-title">Showcase Reviews</h5>
                                <p className="card-text">
                                    Display customer reviews to build trust and credibility.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* How It Works Section */}
            <div className="bg-light py-5">
                <div className="container">
                    <h2 className="text-center mb-4">How It Works</h2>
                    <div className="row text-center">
                        <div className="col-md-4 mb-3">
                            <i className="bi bi-ui-checks fs-1 text-primary mb-2"></i>
                            <h6>Create Form</h6>
                            <p className="small">Create a simple feedback form in minutes.</p>
                        </div>
                        <div className="col-md-4 mb-3">
                            <i className="bi bi-send fs-1 text-success mb-2"></i>
                            <h6>Share with Customers</h6>
                            <p className="small">Send the form link via email or WhatsApp.</p>
                        </div>
                        <div className="col-md-4 mb-3">
                            <i className="bi bi-display fs-1 text-warning mb-2"></i>
                            <h6>Display Reviews</h6>
                            <p className="small">Show feedback directly on your website.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Call To Action Section */}
            <div className="container py-5 text-center">
                <h2 className="mb-3">Start Collecting Feedback Today</h2>
                <p className="lead mb-4">
                    Improve customer trust and grow your business with real reviews.
                </p>
                <button className="btn btn-primary btn-lg">
                    Get Started
                </button>
            </div>
        </>
    );
}
