import React from "react";

export default function StarRating({ rating, setRating }) {
  const totalStars = 5;

  return (
    <div style={{ display: "flex", gap: "5px", cursor: "pointer" }}>
      {[...Array(totalStars)].map((_, index) => (
        <span
          key={index}
          style={{
            fontSize: "28px",
            color: index < rating ? "#f1c40f" : "#ccc"
          }}
          onClick={() => setRating(index + 1)}
        >
          ★
        </span>
      ))}
    </div>
  );
}
