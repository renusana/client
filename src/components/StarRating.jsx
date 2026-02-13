// Star Rating page

export default function StarRating({ rating, setRating }) {
    return (
        <div>
            {[1, 2, 3, 4, 5].map((star) => (
                <span
                    key={star}
                    style={{ cursor: "pointer", fontSize: "1.5rem" }}
                    className={star <= rating ? "text-warning" : "text-secondary"}
                    onClick={() => setRating(star)}
                >
                    ★
                </span>
            ))}
        </div>
    );
}
