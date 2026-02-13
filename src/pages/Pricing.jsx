// Pricing page

import pricingimg from "../assets/images/pricingimg.avif";

export default function Pricing() {
    return (
        <>
            {/* Intro Section */}
            <div className="container py-5">
                <div className="row align-items-center">

                    {/* Left Image */}
                    <div className="col-md-6 mb-4 mb-md-0 text-center">
                        <img
                            src={pricingimg}
                            alt="Pricing Plans"
                            className="img-fluid rounded-4 shadow-sm"
                            style={{ maxHeight: "350px", objectFit: "contain" }}
                        />
                    </div>

                    {/* Right Content */}
                    <div className="col-md-6">
                        <h2 className="fw-bold mb-3">Simple & Transparent Pricing</h2>
                        <p className="lead">
                            Choose a plan that fits your business size and goals.
                            Upgrade anytime as your needs grow.
                        </p>
                        <p className="text-muted">
                            No hidden charges. Cancel anytime. Get full access
                            to powerful feedback tools.
                        </p>
                    </div>

                </div>
            </div>

            {/* Pricing Section */}
            <div className="container py-5">
                <h2 className="text-center mb-4">Pricing Plans</h2>

                <div className="row text-center g-4">

                    {/* Basic */}
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm p-4">
                            <span className="badge bg-secondary mb-3">Free</span>
                            <h4>Basic</h4>
                            <h3 className="my-3">₹0</h3>
                            <ul className="list-unstyled mb-4">
                                <li>✔ Collect up to 20 reviews</li>
                                <li>✔ Basic feedback form</li>
                                <li>✔ Email support</li>
                            </ul>
                            <button className="btn btn-outline-primary">
                                Get Started
                            </button>
                        </div>
                    </div>

                    {/* Pro */}
                    <div className="col-md-4">
                        <div className="card h-100 shadow p-4 border-primary">
                            <span className="badge bg-primary mb-3">
                                Most Popular
                            </span>
                            <h4>Pro</h4>
                            <h3 className="my-3">₹499 / month</h3>
                            <ul className="list-unstyled mb-4">
                                <li>✔ Unlimited reviews</li>
                                <li>✔ Custom feedback forms</li>
                                <li>✔ Analytics dashboard</li>
                                <li>✔ Priority support</li>
                            </ul>
                            <button className="btn btn-primary">
                                Choose Pro
                            </button>
                        </div>
                    </div>

                    {/* Enterprise */}
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm p-4">
                            <span className="badge bg-dark mb-3">Advanced</span>
                            <h4>Enterprise</h4>
                            <h3 className="my-3">₹999 / month</h3>
                            <ul className="list-unstyled mb-4">
                                <li>✔ Team access</li>
                                <li>✔ Advanced analytics</li>
                                <li>✔ API integration</li>
                                <li>✔ Dedicated support</li>
                            </ul>
                            <button className="btn btn-outline-dark">
                                Contact Sales
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
