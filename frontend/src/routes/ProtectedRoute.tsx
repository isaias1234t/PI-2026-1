import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export const ProtectedRoute: React.FC<{
  children: React.ReactElement;
  allowedRole: string;
}> = ({
  children,
  allowedRole
}) => {

  const { user, loading } =
    useContext(AuthContext);

  if (loading) {

    return (
      <div className="p-8 text-center font-bold">
        Carregando...
      </div>
    );

  }

  if (!user) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }

  if (
    user.role !== allowedRole &&
    user.role !== "ROLE_ADMIN"
  ) {

    return (
      <Navigate
        to="/"
        replace
      />
    );

  }

  return children;

};