import { BrowserRouter, Routes, Route } from "react-router-dom";
import Users from "./pages/users";
import Products from "./pages/products";
import Orders from "./pages/order";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/products" element={<Products />} />
        <Route path="/order" element={<Orders />} />
      </Routes>
    </BrowserRouter>
  );
}