import { Routes, Route } from "react-router-dom";
import { Home } from "../pages/Home";
import { SearchPage } from "../pages/SearchPage";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";
import { Cart } from "../pages/Cart";
import { ShoppingListManager } from "../pages/ShoppingListManager";
import { MarketDashboard } from "../pages/MarketDashboard";
import { AdminDashboard } from "../pages/AdminDashboard";
import { ProtectedRoute } from "./ProtectedRoute";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/lists" element={
        <ProtectedRoute allowedRole="ROLE_USER">
          <ShoppingListManager />
        </ProtectedRoute>
      } />
      <Route path="/market/dashboard" element={
        <ProtectedRoute allowedRole="ROLE_MARKET">
          <MarketDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRole="ROLE_ADMIN">
          <AdminDashboard />
        </ProtectedRoute>
      } />
    </Routes>
  );
};
