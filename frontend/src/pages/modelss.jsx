import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { gql, useQuery } from "@apollo/client";


const GET_BRAND = gql`
  query GetBrand($id: ID!) {
    findUniqueBrand(id: $id) {
      id
      name
      origin
      image
    }
  }
`;

const GET_MODELS = gql`
  query GetModels($id: ID!) {
    findBrandModels(id: $id, sortBy: { field: name, order: ASC }) {
      id
      name
      type
      image
      price
    }
  }
`;

export default function BrandModels() {
  const { id } = useParams();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const { data: brandData, loading: brandLoading, error: brandError } = useQuery(GET_BRAND, {
    variables: { id },
  });

  const { data: modelsData, loading: modelsLoading, error: modelsError } = useQuery(GET_MODELS, {
    variables: { id },
  });

  if (brandLoading || modelsLoading) return <p style={{ textAlign: "center" }}>Loading brand models...</p>;
  if (brandError || modelsError)
    return <p style={{ textAlign: "center", color: "red" }}>Error loading: {brandError?.message || modelsError?.message}</p>;

  const brand = brandData?.findUniqueBrand;
  const models = modelsData?.findBrandModels || [];


  const filteredModels = models.filter((m) => {
    return m.name.toLowerCase().includes(search.toLowerCase()) && (filter === "" || m.type === filter);
  });


  const start = (page - 1) * perPage;
  const paginatedModels = filteredModels.slice(start, start + perPage);
  const totalPages = Math.ceil(filteredModels.length / perPage);

  return (
    <div className="brand-page">
    
      <header style={{ padding: "20px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link to="/" style={{ textDecoration: "none", color: "black" }}>← Back To Home</Link>
        <h2 style={{ fontWeight: "bold", fontSize: "20px" }}>VibeStrings</h2>
      </header>

   
      {brand && (
        <section style={{ background: "orange", color: "white", padding: "60px 20px", textAlign: "center" }}>
          <img src={brand.image} alt={brand.name} style={{ width: "220px", margin: "0 auto", display: "block" }} />
          <h1 style={{ marginTop: "20px", fontSize: "36px" }}>Play like a Rock star</h1>
          <p style={{ maxWidth: "600px", margin: "20px auto", fontSize: "16px", lineHeight: "1.6" }}>
            With a legacy dating back to the 1900s, {brand.name} blends expert craftsmanship and cutting-edge
            innovation to deliver guitars that inspire musicians worldwide.
          </p>
        </section>
      )}

   
      <section style={{ display: "flex", justifyContent: "center", gap: "15px", margin: "40px 0" }}>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: "10px", borderRadius: "6px" }}>
          <option value="">Filter by type</option>
          <option value="electric">Electric</option>
          <option value="acoustic">Acoustic</option>
          <option value="bass">Bass</option>
        </select>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc", width: "200px" }}
        />
      </section>

    
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "30px", padding: "0 50px" }}>
        {paginatedModels.map((model) => (
          <Link key={model.id} to={`/details/${id}/${model.id}`} style={{ textDecoration: "none", color: "inherit" }}>
            <div
              style={{
                border: "1px solid #eee",
                borderRadius: "12px",
                padding: "20px",
                textAlign: "center",
                transition: "0.3s",
                background: "white",
              }}
            >
              <img src={model.image} alt={model.name} style={{ width: "100%", height: "180px", objectFit: "contain", marginBottom: "15px" }} />
              <h3 style={{ fontSize: "18px" }}>{model.name}</h3>
              <p style={{ fontWeight: "bold", color: "#444" }}>${model.price}</p>
            </div>
          </Link>
        ))}
      </div>

    
      <div style={{ display: "flex", justifyContent: "center", marginTop: "40px", gap: "10px" }}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            style={{
              padding: "8px 12px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              background: page === i + 1 ? "orange" : "white",
              color: page === i + 1 ? "white" : "black",
              cursor: "pointer",
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>

  
      <footer style={{ marginTop: "60px", background: "#f7f7f7", padding: "40px", textAlign: "center" }}>
        <h3>VibeStrings</h3>
        <p>📧 Enquiry@VibeStrings.com</p>
        <p>📍 San Francisco</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "50px", marginTop: "20px" }}>
          <div>
            <h4>PAGES</h4>
            <p>Store</p>
            <p>Collections</p>
            <p>Support</p>
          </div>
          <div>
            <h4>PRODUCT</h4>
            <p>Terms</p>
            <p>Privacy Policy</p>
            <p>Copyright</p>
          </div>
          <div>
            <h4>FOLLOW US</h4>
            <p>Facebook</p>
            <p>Twitter</p>
            <p>Instagram</p>
          </div>
        </div>
        <p style={{ marginTop: "30px", fontSize: "14px", color: "#777" }}>© 2022 Copyright | VibeStrings</p>
      </footer>
    </div>
  );
}
