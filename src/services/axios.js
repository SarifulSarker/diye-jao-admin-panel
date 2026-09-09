import axios from "axios";
import store from "../store";
import { authActions } from "../store/reducers/authReducer";

// create axios instance
export default (baseURL = import.meta.env.VITE_APP_BASE_URL) => {
  const instance = axios.create({
    baseURL,
  });

  // request interceptor to add the auth token header to requests
  instance.interceptors.request.use((config) => {
    const accessToken = store.getState().auth.accessToken;
    const refreshToken = store.getState().auth.refreshToken;

    config.headers = {
      "Content-Type": config.headers["Content-Type"]
        ? config.headers["Content-Type"]
        : "application/json",
      Authorization: `Bearer ${accessToken}`,
      "x-refresh-token": refreshToken,
    };
    return config;
  });

  // response interceptor to refresh token on receiving token expired error
  instance.interceptors.response.use(
    (response) => {
      const newRefreshToken = response.headers["x-refresh-token"];

      if (newRefreshToken) {
        store.dispatch(authActions.updateRefreshToken(newRefreshToken));
      }

      return response;
    },
    async (error) => {
      if (error.response?.status === 401) {
        store.dispatch(authActions.signout());
        return;
      }
      return Promise.reject(error);
    }
  );

  return instance;
};
