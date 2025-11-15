import React from "react";

export default function ReviewCard({ review }) {
  return (
    <div style={{
      padding: "15px",
      marginTop: "15px",
      background: "white",
      borderRadius: "10px",
      boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
    }}>
      <h3>{review.reviewerName}</h3>
      <p>{review.subject}</p>
      <p>{review.reviewText}</p>
      <p>⭐ {review.rating}</p>
    </div>
  );
}
