import React, { useEffect } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Products from "./components/products/Products";
import Carts from "./components/carts/Carts";

const App = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="bg-gray-800 text-white">
      <div className="w-full h-[100px] border-b-2 border-white flex justify-center items-center gap-[50px]">
        <div className="flex justify-center items-center gap-[10px]">
          <button
            className="border-2 w-[120px] h-[40px] rounded-[5px]"
            onClick={() => {
              navigate("/");
            }}
          >
            Products
          </button>
          <button
            className="border-2 w-[120px] h-[40px] rounded-[5px]"
            onClick={() => {
              navigate("/carts");
            }}
          >
            Carts
          </button>
        </div>
        <h1 className="w-[200px] text-[40px]">{location.pathname == "/" ? "Products" : "Carts"}</h1>
      </div>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/carts" element={<Carts />} />
      </Routes>
    </div>
  );
};

export default App;
