import React, { useReducer, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const initialState = {
  name: "",
  city: "",
  foundedOn: "",
  address: "",
  errors: {},
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_FIELD":
      return {
        ...state,
        [action.field]: action.value,
        errors: { ...state.errors, [action.field]: "" },
      };

    case "SET_ERRORS":
      return { ...state, errors: action.errors };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

export default function AddCompany() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();

  const handleChange = (e) => {
    dispatch({
      type: "SET_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const validate = () => {
    let errors = {};

    if (!state.name.trim()) errors.name = "Company name is required";
    if (!state.city.trim()) errors.city = "City is required";
    if (!state.foundedOn.trim()) errors.foundedOn = "Founded date is required";
    if (!state.address.trim()) errors.address = "Address is required";

    dispatch({ type: "SET_ERRORS", errors });
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    await api.post("/company/add", {
      name: state.name,
      city: state.city,
      foundedOn: state.foundedOn,
      address: state.address,
    });

    alert("Company Added!");

    dispatch({ type: "RESET" });
    navigate(-1);
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          padding: "8px 15px",
          background: "transparent",
          border: "1px solid #888",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ← Back
      </button>

      <h2 style={{ marginBottom: "25px" }}>Add Company</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          background: "#fff",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        }}
      >
        <div>
          <label>Company Name</label>
          <input
            name="name"
            value={state.name}
            onChange={handleChange}
            placeholder="Enter company name"
            style={inputStyle}
          />
          {state.errors.name && <p style={errorStyle}>{state.errors.name}</p>}
        </div>

        <div>
          <label>City</label>
          <input
            name="city"
            value={state.city}
            onChange={handleChange}
            placeholder="Enter city"
            style={inputStyle}
          />
          {state.errors.city && <p style={errorStyle}>{state.errors.city}</p>}
        </div>

        <div>
          <label>Founded On</label>
          <input
            name="foundedOn"
            value={state.foundedOn}
            onChange={handleChange}
            placeholder="01-01-2020"
            style={inputStyle}
          />
          {state.errors.foundedOn && (
            <p style={errorStyle}>{state.errors.foundedOn}</p>
          )}
        </div>

        <div>
          <label>Address</label>
          <textarea
            name="address"
            value={state.address}
            onChange={handleChange}
            placeholder="Enter address"
            style={{ ...inputStyle, height: "80px", resize: "none" }}
          />
          {state.errors.address && (
            <p style={errorStyle}>{state.errors.address}</p>
          )}
        </div>

        <button
          type="submit"
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontSize: "16px",
            color: "#fff",
            background: "linear-gradient(90deg, #6a11cb, #2575fc)",
          }}
        >
          Add Company
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  marginTop: "5px",
  fontSize: "14px",
};

const errorStyle = {
  color: "red",
  marginTop: "4px",
  fontSize: "13px",
};
