// Testimonial card page

export default function TestimonialCard({ name, text, rating, image }) {
    return (
        <div className="card p-4 shadow h-100 text-center">

            {/* Profile Image */}
            <img
                src={image}
                alt={name}
                className="rounded-circle mx-auto mb-3"
                width="70"
                height="70"
                style={{ objectFit: "cover" }}
            />

            {/* Quote */}
            <p className="fst-italic mb-2">
                “{text}”
            </p>

            {/* Name */}
            <h6 className="fw-bold mb-1">{name}</h6>

            {/* Rating */}
            <div className="text-warning">
                {"★".repeat(rating)}
                {"☆".repeat(5 - rating)}
            </div>
        </div>
    );
}
