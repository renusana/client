// Testimonials page

import TestimonialCard from "../components/TestimonialCard";
import user1 from "../assets/images/user1.webp";
import user2 from "../assets/images/user2.jpg";
import user3 from "../assets/images/user3.avif";
import user4 from "../assets/images/user4.avif";
import user5 from "../assets/images/user5.avif";
import user6 from "../assets/images/user6.jpg";

const feedbacks = [
    {
        name: "Arun",
        text: "Amazing service! The platform is easy to use and very effective.",
        rating: 5,
        image: user5
    },
    {
        name: "Priya",
        text: "Very helpful team. Support was quick and solved our issues fast.",
        rating: 4,
        image: user1
    },
    {
        name: "Rahul",
        text: "Good experience overall. Feedback collection became much easier.",
        rating: 3,
        image: user6
    },
    {
        name: "Sneha",
        text: "Nice support! Clean UI and smooth experience throughout.",
        rating: 4,
        image: user3
    },
    {
        name: "Vikram",
        text: "Highly recommended. Helped us build customer trust quickly.",
        rating: 5,
        image: user2
    },
    {
        name: "Ananya",
        text: "Simple and powerful tool. Perfect for growing businesses.",
        rating: 4,
        image: user4
    }
];

export default function Testimonials() {

    const totalRatings = feedbacks.reduce((sum, f) => sum + f.rating, 0);
    const averageRating = (totalRatings / feedbacks.length).toFixed(1);

    return (
        <>
            <div className="container py-5">
                <h1 className="text-center mb-3 fw-semibold">Client Testimonials</h1>

                {/* Average Rating */}
                <div className="text-center mb-4">
                    <h4>
                        Average Rating:{" "}
                        <span className="text-warning">
                            {"★".repeat(Math.round(averageRating))}
                            {"☆".repeat(5 - Math.round(averageRating))}
                        </span>
                    </h4>
                    <p className="text-muted">{averageRating} / 5 based on {feedbacks.length} reviews</p>
                </div>

                <div className="row g-4">
                    {feedbacks.map((item, index) => (
                        <div className="col-md-4" key={index}>
                            <TestimonialCard {...item} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Carousel Testimonials Section */}
            <div className="bg-info-subtle py-5 mt-5">
                <div className="container">
                    <h2 className="text-center mb-4">What Our Clients Say</h2>

                    <div
                        id="testimonialCarousel"
                        className="carousel slide"
                        data-bs-ride="carousel"
                    >
                        <div className="carousel-inner">

                            {[0, 3].map((startIndex, i) => (
                                <div
                                    className={`carousel-item ${i === 0 ? "active" : ""}`}
                                    key={i}
                                >
                                    <div className="row g-4">
                                        {feedbacks
                                            .slice(startIndex, startIndex + 3)
                                            .map((item, index) => (
                                                <div className="col-md-4" key={index}>
                                                    <TestimonialCard {...item} />
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            ))}

                        </div>

                        {/* Controls */}
                        <button
                            className="carousel-control-prev"
                            type="button"
                            data-bs-target="#testimonialCarousel"
                            data-bs-slide="prev"
                        >
                            <span className="carousel-control-prev-icon"></span>
                        </button>

                        <button
                            className="carousel-control-next"
                            type="button"
                            data-bs-target="#testimonialCarousel"
                            data-bs-slide="next"
                        >
                            <span className="carousel-control-next-icon"></span>
                        </button>
                    </div>
                </div>
            </div>

        </>
    );
}
