import { Loader, Stack } from "@mantine/core";
import { useMutation } from "@tanstack/react-query";
import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { DASHBOARD } from "../constants/AppUrls";
import { authActions } from "../store/reducers/authReducer";
import { handleErrorResponse } from "../utils/utils";
import { SignOutApi } from "../services/auth";
import { NotificationUtil } from "../utils/notifications";

const PublicLayout = () => {
  const isAuth = useSelector((state) => state.auth.isAuth);
  const location = useLocation();
  const dispatch = useDispatch();
  const signOutStarted = useRef(false);

  const isSigninRoute = location.pathname === "/";
  const isSignupRoute = location.pathname.startsWith("/signup/");
  const isInviteRoute = location.pathname.startsWith("/invite/");

  const { mutate: signOutMutate, isPending: isSigningOut } = useMutation({
    mutationFn: SignOutApi,
    onSuccess: () => {
      dispatch(authActions.signout());
    },
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  useEffect(() => {
    if (isSignupRoute && isAuth && !signOutStarted.current) {
      signOutStarted.current = true;
      signOutMutate();
    }
  }, [isSignupRoute, isAuth, signOutMutate]);

  if (isSigningOut) {
    return (
      <Stack
        style={{
          width: "100%",
          height: "100vh",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Loader />
      </Stack>
    );
  }

  if (isAuth && isSigninRoute && !isInviteRoute) {
    return <Navigate to={DASHBOARD} replace />;
  }

  return <Outlet />;
};

export default PublicLayout;
