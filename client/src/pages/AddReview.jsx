import React, { useReducer } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import StarRating from "../components/StarRating";
import styled from "styled-components";

const initialState = {
  reviewerName: "",
  subject: "",
  reviewText: "",
  rating: 0,
  errors: {}
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_FIELD":
      return {
        ...state,
        [action.field]: action.value,
        errors: { ...state.errors, [action.field]: "" }
      };

    case "SET_RATING":
      return {
        ...state,
        rating: action.rating,
        errors: { ...state.errors, rating: "" }
      };

    case "SET_ERRORS":
      return { ...state, errors: action.errors };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

export default function AddReview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(reducer, initialState);

  const validate = () => {
    let errors = {};

    if (!state.reviewerName.trim()) errors.reviewerName = "Full name is required";
    if (!state.subject.trim()) errors.subject = "Subject is required";
    if (state.reviewText.trim().length < 10)
      errors.reviewText = "Review must be at least 10 characters";
    if (state.rating === 0) errors.rating = "Please select a rating";

    dispatch({ type: "SET_ERRORS", errors });

    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    await api.post("/review/add", {
      reviewerName: state.reviewerName,
      subject: state.subject,
      reviewText: state.reviewText,
      rating: state.rating,
      companyId: id,
    });

    alert("Review Added Successfully!");

    dispatch({ type: "RESET" });
    navigate(-1);
  };

  return (
    <Wrapper>
    <div className="reviewContainer">

      <button className="backBtn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h2 className="title">Add Review</h2>

      <form className="reviewForm" onSubmit={handleSubmit}>

        <div className="formGroup">
          <label>Full Name</label>
          <input
            name="reviewerName"
            value={state.reviewerName}
            onChange={(e) => dispatch({
              type: "SET_FIELD",
              field: "reviewerName",
              value: e.target.value
            })}
            placeholder="Enter your name"
            className="inputBox"
          />
          {state.errors.reviewerName && (
            <p className="errorText">{state.errors.reviewerName}</p>
          )}
        </div>

        <div className="formGroup">
          <label>Subject</label>
          <input
            name="subject"
            value={state.subject}
            onChange={(e) => dispatch({
              type: "SET_FIELD",
              field: "subject",
              value: e.target.value
            })}
            placeholder="Enter subject"
            className="inputBox"
          />
          {state.errors.subject && (
            <p className="errorText">{state.errors.subject}</p>
          )}
        </div>

        <div className="formGroup">
          <label>Review</label>
          <textarea
            name="reviewText"
            value={state.reviewText}
            onChange={(e) => dispatch({
              type: "SET_FIELD",
              field: "reviewText",
              value: e.target.value
            })}
            placeholder="Write something..."
            className="textArea"
          />
          {state.errors.reviewText && (
            <p className="errorText">{state.errors.reviewText}</p>
          )}
        </div>

        <div className="formGroup">
          <label style={{ marginBottom: "8px", display: "block" }}>
            Select Rating:
          </label>
          <StarRating
            rating={state.rating}
            setRating={(r) => dispatch({ type: "SET_RATING", rating: r })}
          />
          {state.errors.rating && (
            <p className="errorText">{state.errors.rating}</p>
          )}
        </div>

        <button type="submit" className="submitBtn">
          Submit Review
        </button>
      </form>
    </div>
    </Wrapper>
  );
}

const Wrapper = styled.div`
.reviewContainer {
  max-width: 650px;
  margin: 0 auto;
  padding: 40px;
}

.backBtn {
  padding: 8px 15px;
  background: transparent;
  border: 1px solid #999;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 20px;
}

.title {
  margin-bottom: 25px;
}

.reviewForm {
  background: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.formGroup label {
  font-weight: 500;
}

.inputBox,
.textArea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 14px;
  margin-top: 5px;
}

.textArea {
  height: 100px;
  resize: none;
}

.errorText {
  color: red;
  font-size: 13px;
  margin-top: 3px;
}

.submitBtn {
  padding: 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  color: white;
  background: linear-gradient(90deg, #6a11cb, #2575fc);
  margin-top: 10px;
}

@media (max-width: 600px) {
  .reviewContainer {
    padding: 20px;
  }

  .reviewForm {
    padding: 20px;
  }
}

`;
