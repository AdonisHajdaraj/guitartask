import React from "react";
import { Routes, Route } from "react-router-dom";
import Brands from "./pages/Home";
import BrandModels from "./pages/modelss";
import ProductDetail from "./pages/details";

export default function App() {
  return (
   
       <Routes>
      <Route path="/" element={<Brands />} />
      <Route path="/brand/:id" element={<BrandModels />} />
    <Route path="/details/:brandId/:modelId" element={<ProductDetail />} />


    </Routes>
  
  );
}

