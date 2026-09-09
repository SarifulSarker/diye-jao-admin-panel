import axios from "./axios";

export const GetUserApi = async (params) => {
  const response = await axios().get("/users", { params });

  return response;
};

export const CreateUserApi = async (data) => {
  const response = await axios().post("/users", data);

  return response;
};

export const UpdateUserApi = async (uuid, data) => {
  const response = await axios().put(`/users/${uuid}`, data);

  return response;
};

export const ChangeUserStatusApi = async (uuid) => {
  const response = await axios().delete(`/users/${uuid}`);

  return response;
};