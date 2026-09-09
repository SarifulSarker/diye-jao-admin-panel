import axios from "./axios";

export const SignInApi = async (payload) => {
  const response = await axios().post("/auth/login", payload);
  return response;
};

export const SignOutApi = async () => {
  const response = await axios().post("/auth/logout");
  return response;
};

export const sendOtpApi = async ({ identifier }) => {
  const response = await axios().post("/auth/reset-password-trigger", {
    identifier: identifier,
  });
  return response;
};

export const verifyOtpApi = async ({ token, otp }) => {
  const response = await axios().post("/auth/otp-verify-reset-password", {
    token: token,
    otp: otp,
  });
  return response;
};

export const resetPasswordApi = async ({ userUid, password }) => {
  const response = await axios().patch("/auth/reset-password", {
    userUid: userUid,
    password: password,
  });
  return response;
};
