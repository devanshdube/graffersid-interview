import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import CompanyCard from "../components/CompanyCard";
import styled from "styled-components";

export default function Home() {
  const [companies, setCompanies] = useState([]);
  const [cities, setCities] = useState([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [sort, setSort] = useState("name");
  const [loading, setLoading] = useState(true);

  // Debounce search (delay 400 ms)
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    loadCompanies();
  }, [debouncedSearch, city, sort]);

  const loadCompanies = async () => {
    setLoading(true);
    try {
      const res = await api.get(
        `/company/list?search=${debouncedSearch}&city=${city}&sort=${sort}`
      );

      setCompanies(res.data.data);
      setCities(res.data.cities);
    } catch (err) {
      console.log("Error loading companies:", err);
    }
    setLoading(false);
  };

  return (
    <>
      <Wrapper>
        <div className="homeContainer">
          <div className="filterBar">
            <div className="leftFilters">

              <select
                className="selectBox"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                <option value="">Select City</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <input
                placeholder="Search Company..."
                className="searchInput"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <Link to="/add-company">
                <button className="purpleBtn">+ Add Company</button>
              </Link>
            </div>

            <div className="rightSort">
              <label>Sort:</label>
              <select
                className="selectBox"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="name">Name</option>
                <option value="rating">Rating</option>
                <option value="date">Newest</option>
              </select>
            </div>
          </div>

          <hr className="divider" />

          {loading && <p className="loadingText">Loading companies...</p>}

          {!loading && companies.length === 0 && (
            <p className="noDataText">No companies found.</p>
          )}

          <h3 className="resultHeading">Result Found: {companies.length}</h3>

          <div className="listWrapper">
            {companies.map((c) => (
              <CompanyCard key={c._id} company={c} />
            ))}
          </div>
        </div>
      </Wrapper>
    </>
  );
}

const Wrapper = styled.div`
  .homeContainer {
    padding: 20px 70px;
  }

  .filterBar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
    margin-bottom: 20px;
  }

  .leftFilters {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
  }

  .selectBox {
    padding: 10px 15px;
    border-radius: 8px;
    border: 1px solid #ccc;
    min-width: 180px;
    font-size: 14px;
  }

  .searchInput {
    padding: 10px 15px;
    border-radius: 8px;
    border: 1px solid #ccc;
    min-width: 250px;
    font-size: 14px;
  }

  .purpleBtn {
    padding: 10px 20px;
    background: linear-gradient(90deg, #6a11cb, #2575fc);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
  }

  .rightSort {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .divider {
    margin-bottom: 20px;
    opacity: 0.3;
  }

  .resultHeading {
    margin-bottom: 20px;
  }

  .listWrapper {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .loadingText,
  .noDataText {
    margin: 25px 0;
    font-size: 18px;
    opacity: 0.6;
    text-align: center;
  }

  @media (max-width: 900px) {
    .homeContainer {
      padding: 20px 30px;
    }

    .searchInput {
      min-width: 180px;
    }
  }

  @media (max-width: 600px) {
    .filterBar {
      flex-direction: column;
      align-items: flex-start;
    }

    .leftFilters {
      flex-direction: column;
      width: 100%;
    }

    .searchInput,
    .selectBox,
    .purpleBtn {
      width: 100%;
    }

    .rightSort {
      width: 100%;
      justify-content: space-between;
    }
  }
`;
