import axios from "./axios";

export const GetDiyeJawLogs = async (params) => {
  const response = await axios().get("logs/user-logs", { params });
  return response;
};

export const GetDiyeJawErrorLogs = async (params) => {
  const response = await axios().get("logs/error-logs", { params });
  return response;
};
