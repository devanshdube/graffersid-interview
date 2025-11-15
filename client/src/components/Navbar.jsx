import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

export default function Navbar() {
  return (
    <Wrapper>
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 40px",
      boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
      alignItems: "center"
    }}>
      <Link to="/" style={{ textDecoration: "none" }}>
        <h2 style={{ fontWeight: "700" }}>
          <span style={{ color: "purple" }}>Review</span>
          <span>&RATE</span>
        </h2>
      </Link>

      <div style={{ display: "flex", gap: "20px" }}>
        <button className="detailBtn">SignUp</button>
        <button className="detailBtn">Login</button>
      </div>
    </div>
    </Wrapper>
  );
}

const Wrapper = styled.div`
.detailBtn {
  padding: 10px 20px;
  background: #222;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s ease;
}
`;
