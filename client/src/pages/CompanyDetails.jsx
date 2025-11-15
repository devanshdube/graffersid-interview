import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import ReviewCard from "../components/ReviewCard";
import StarRating from "../components/StarRating";
import locationIcon from "../download.svg";
import styled from "styled-components";

export default function CompanyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [company, setCompany] = useState({});
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    loadCompany();
    loadReviews();
  }, []);

  const loadCompany = async () => {
    const res = await api.get(`/company/${id}`);
    setCompany(res.data);
  };

  const loadReviews = async () => {
    const res = await api.get(`/review/${id}`);
    setReviews(res.data);
  };

  return (
    <Wrapper>
    <div className="companyDetailContainer">

      <button className="backBtn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="companyTopCard">

        <div className="logoAndInfo">
          <img
            src={"https://images.crunchbase.com/image/upload/c_pad,f_auto,q_auto:eco,dpr_1/qp8rxi2jae4uinry2dv7?ik-sanitizeSvg=true"}
            className="companyLogo"
            alt="logo"
          />

          <div>
            <h2 className="companyName">{company.name}</h2>

            <div className="locationRow">
              <img src={locationIcon} alt="loc" className="locIcon" />
              <p>{company.address}</p>
            </div>

            <div className="ratingRow">
              <StarRating rating={company.avgRating || 0} />
              <p className="reviewCount">{company.totalReviews} Reviews</p>
            </div>
          </div>
        </div>

        <div className="topRight">
          <p className="foundedText">Founded on 01-01-2016</p>

          <Link to={`/add-review/${id}`}>
            <button className="purpleBtn">+ Add Review</button>
          </Link>
        </div>
      </div>

      <hr className="divider" />

      <p className="resultText">Result Found: {reviews.length}</p>

      <div className="reviewList">
        {reviews.map((r) => (
          <ReviewCard key={r._id} review={r} />
        ))}
      </div>
    </div>
    </Wrapper>
  );
}
const Wrapper = styled.div`
.companyDetailContainer {
  padding: 30px 80px;
}

.backBtn {
  padding: 8px 15px;
  background: transparent;
  border: 1px solid #999;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 20px;
}

.companyTopCard {
  display: flex;
  justify-content: space-between;
  background: #fff;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 3px 12px rgba(0,0,0,0.1);
  align-items: center;
  gap: 30px;
}

.logoAndInfo {
  display: flex;
  align-items: center;
  gap: 20px;
}

.companyLogo {
  width: 80px;
  height: 80px;
  border-radius: 12px;
  object-fit: cover;
}

.companyName {
  font-size: 20px;
  font-weight: 700;
}

.locationRow {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #555;
  margin-top: 5px;
}

.locIcon {
  width: 16px;
}

.ratingRow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
}

.reviewCount {
  font-size: 14px;
  color: #333;
}

.topRight {
  text-align: right;
}

.foundedText {
  color: #888;
  font-size: 14px;
  margin-bottom: 10px;
}

.purpleBtn {
  padding: 10px 20px;
  background: linear-gradient(90deg, #6a11cb, #2575fc);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.divider {
  margin: 25px 0;
  opacity: 0.2;
}

.resultText {
  color: #444;
  margin-bottom: 15px;
}

.reviewList {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ---------------- RESPONSIVE ---------------- */
@media (max-width: 900px) {
  .companyDetailContainer {
    padding: 20px 40px;
  }
}

@media (max-width: 700px) {
  .companyTopCard {
    flex-direction: column;
    text-align: center;
  }

  .topRight {
    text-align: center;
  }

  .logoAndInfo {
    flex-direction: column;
    text-align: center;
  }
}

`;