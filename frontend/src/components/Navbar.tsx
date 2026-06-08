import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { CartContext } from "../contexts/CartContext";
import { ShoppingCart, LogOut, LayoutDashboard } from "lucide-react";

export const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { count } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getDashboardLink = () => {
    if (user?.role === "ROLE_ADMIN") return "/admin/dashboard";
    if (user?.role === "ROLE_MARKET") return "/market/dashboard";
    return "/lists";
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-black text-2xl bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
          BAC
        </Link>

        <div className="flex gap-3 items-center">
          {/* Cart button - always visible */}
          <Link to="/cart" className="relative border border-slate-200 text-slate-700 font-semibold px-3 py-2 rounded-lg hover:bg-slate-50 transition flex items-center gap-1">
            <ShoppingCart size={18} />
            <span className="hidden sm:inline">Carrinho</span>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>

          {user ? (
            <>
              <span className="text-slate-600 text-sm font-medium hidden md:block">
                Olá, {user.name.split(" ")[0]}
              </span>
              <Link
                to={getDashboardLink()}
                className="border border-primary text-primary font-semibold px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition flex items-center gap-1"
              >
                <LayoutDashboard size={16} />
                <span className="hidden sm:inline">Painel</span>
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-50 border border-red-200 text-red-600 font-semibold px-3 py-2 rounded-lg hover:bg-red-100 transition flex items-center gap-1"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="border border-primary text-primary font-semibold px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition"
              >
                Entrar
              </Link>
              <Link
                to="/register"
                className="bg-primary text-white font-semibold px-4 py-2 rounded-lg hover:bg-green-600 transition"
              >
                Cadastrar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
