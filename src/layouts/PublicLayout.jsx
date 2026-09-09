import { Loader, Stack } from "@mantine/core";
import { useMutation } from "@tanstack/react-query";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";
import { authActions } from "../store/reducers/authReducer";
import { handleErrorResponse } from "../utils/utils";
import { SignOutApi } from "../services/auth";
import { NotificationUtil } from "../utils/notifications";
const PublicLayout = () => {
  const isAuth = useSelector((state) => state.auth.isAuth);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { mutate: signOutMutate, isLoading: isSigningOut } = useMutation({
    mutationFn: async () => await SignOutApi(),
    onSuccess: (data) => {
      dispatch(authActions.signout());
      NotificationUtil({
        title: "See you soon!",
        message: "You have been logged out!",
        success: false,
      });
      //navigate(window.location.href);
    },
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  useEffect(() => {
    if (window.location.href.includes("/signup/")) {
      signOutMutate();
    } else {
      if (isAuth) {
        window.location.href = "/dashboard";
      }
    }
  }, []);

  if (isAuth && !window.location.href.includes("/invite/")) {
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

  return <Outlet />;
};

export default PublicLayout;
