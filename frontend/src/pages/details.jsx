import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { gql, useQuery } from "@apollo/client";
import "bootstrap/dist/css/bootstrap.min.css";

const GET_MODEL = gql`
  query GetModel($brandId: ID!, $modelId: ID!) {
    findUniqueModel(brandId: $brandId, modelId: $modelId) {
      id
      name
      type
      image
      description
      price
      specs {
        bodyWood
        neckWood
        fingerboardWood
        pickups
        tuners
        scaleLength
        bridge
      }
      musicians {
        name
        musicianImage
        bands
      }
    }
  }
`;

function ProductDetail() {
  const { brandId, modelId } = useParams();
  const { loading, error, data } = useQuery(GET_MODEL, {
    variables: { brandId, modelId },
  });
  const [activeTab, setActiveTab] = useState("specs");
  const [visibleCount, setVisibleCount] = useState(2);

  if (loading) return <h2 className="text-center mt-5">Loading model...</h2>;
  if (error) return <h2 className="text-center mt-5 text-danger">Error: {error.message}</h2>;

  const model = data?.findUniqueModel;
  if (!model) return <h2 className="text-center mt-5">Model not found.</h2>;

  return (
    <div className="container-fluid p-0">
      {/* Header */}
      <div className="bg-white border-bottom py-3 px-4 d-flex align-items-center justify-content-between">
        <Link to="/" className="text-dark fw-bold">← Back To List</Link>
        <h5 className="m-0 text-danger">VibeStrings</h5>
      </div>

      {/* Hero Section */}
      <div className="d-flex flex-column flex-md-row align-items-center justify-content-between p-5"
           style={{backgroundColor: '#FF6A00'}}>
        <div className="text-white">
          <h2>{model.name}</h2>
          <p className="fs-5 fw-bold">${model.price}</p>
          <p>{model.type}</p>
        </div>
        <div>
          <img src={model.image} alt={model.name} style={{height:'200px'}} />
        </div>
      </div>

      {/* Tabs */}
      <div className="container mt-4">
        <ul className="nav nav-tabs justify-content-center">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "specs" ? "active text-danger" : "text-muted"}`}
              onClick={() => setActiveTab("specs")}
            >
              Specification
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "musicians" ? "active text-danger" : "text-muted"}`}
              onClick={() => setActiveTab("musicians")}
            >
              Who plays it?
            </button>
          </li>
        </ul>
      </div>

      {/* Content */}
      {activeTab === "specs" && (
        <div className="container my-4">
          <ul className="list-group">
            {Object.entries(model.specs).map(([key, value]) => (
              <li key={key} className="list-group-item">
                <strong>{key}:</strong> {value}
              </li>
            ))}
          </ul>
        </div>
      )}

      {activeTab === "musicians" && (
        <div className="container my-5 text-center">
          {model.musicians && model.musicians.length > 0 ? (
            <>
              <div className="row">
                {model.musicians.slice(0, visibleCount).map((m, idx) => (
                  <div key={idx} className="col-md-4 mb-4">
                    <img
                      src={m.musicianImage}
                      alt={m.name}
                      width="120"
                      className="rounded-circle mb-2"
                    />
                    <h6>{m.name}</h6>
                    <p className="text-muted">Bands: {m.bands.join(", ")}</p>
                  </div>
                ))}
              </div>

              {visibleCount < model.musicians.length && (
                <button
                  onClick={() => setVisibleCount(visibleCount + 2)}
                  className="btn btn-outline-secondary"
                >
                  Show More
                </button>
              )}
            </>
          ) : (
            <p>No musicians found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default ProductDetail;
