import React from "react";
import { Link } from "react-router-dom";
import locationIcon from "../download.svg";
import StarRating from "./StarRating";
import styled from "styled-components";

export default function CompanyCard({ company }) {
  const dummyLogo =
    "https://images.crunchbase.com/image/upload/c_pad,f_auto,q_auto:eco,dpr_1/qp8rxi2jae4uinry2dv7?ik-sanitizeSvg=true";

  return (
    <Wrapper>
      <div className="companyCard">
        <div className="logoWrapper">
          <img
            src={dummyLogo}
            alt="logo"
            className="companyLogo"
          />
        </div>

        <div className="companyDetails">
          <h2 className="companyName">{company.name}</h2>

          <div className="locationRow">
            <img src={locationIcon} alt="loc" className="locIcon" />
            <p>{company.address}</p>
          </div>

          <div className="ratingRow">
            <StarRating rating={company.avgRating} />
            <p className="reviewCount">{company.totalReviews} Reviews</p>
          </div>
        </div>

        <div className="rightSection">
          <p className="foundedText">Founded on {company.foundedOn}</p>

          <Link to={`/company/${company._id}`}>
            <button className="detailBtn">Detail Review</button>
          </Link>
        </div>
      </div>
    </Wrapper>
  );
}
const Wrapper = styled.div`
  .companyCard {
    display: flex;
    padding: 20px;
    margin-top: 20px;
    border-radius: 15px;
    background: #fff;
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.1);
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }

  .logoWrapper {
    width: 80px;
    height: 80px;
  }

  .companyLogo {
    width: 100%;
    height: 100%;
    border-radius: 12px;
    object-fit: cover;
  }

  .companyDetails {
    flex: 1;
  }

  .companyName {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 5px;
  }

  .locationRow {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #555;
    font-size: 14px;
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

  .rightSection {
    text-align: right;
  }

  .foundedText {
    font-size: 13px;
    color: gray;
    margin-bottom: 15px;
  }

  .detailBtn {
    padding: 10px 20px;
    background: linear-gradient(90deg, #6a11cb, #2575fc);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
  }

  .detailBtn:hover {
    background: #000;
  }

  /* Responsive */
  @media (max-width: 700px) {
    .companyCard {
      flex-direction: column;
      text-align: center;
    }

    .rightSection {
      text-align: center;
    }
  }
`;
