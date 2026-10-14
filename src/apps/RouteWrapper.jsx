import React from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import ProtectedPage from "../components/layouts/ProtectedPage";
import appRoutes from "../constants/AppRoutes";
import PrivateLayout from "../layouts/PrivateLayout";
import PublicLayout from "../layouts/PublicLayout";
import NoPageFound from "../components/Global/NoPageFound";
import { useSelector } from "react-redux";
import { userWeights } from "../constants/Const";

const RouteWrapper = () => {
  const appUser = useSelector((state) => state.auth.user);

  return (
    <BrowserRouter basename="/admin">
      <Routes>
        {appRoutes.map((route) => {
          const { path, Element, isProtected, isIndexUrl, onlyAdminAccess } =
            route;

          if (isProtected) {
            return (
              <Route element={<PrivateLayout />} key={path}>
                <Route
                  index={isIndexUrl}
                  path={path}
                  element={
                    onlyAdminAccess &&
                    appUser?.userWeight < userWeights?.ADMIN_MT ? (
                      <Navigate to="/not-found" />
                    ) : (
                      <ProtectedPage>
                        <Element />
                      </ProtectedPage>
                    )
                  }
                />
              </Route>
            );
          } else {
            return (
              <Route element={<PublicLayout />} key={path}>
                <Route index={isIndexUrl} path={path} element={<Element />} />
              </Route>
            );
          }
        })}
        <Route element={<PublicLayout />}>
          <Route path="*" element={<NoPageFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default RouteWrapper;
