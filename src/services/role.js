import axios from "./axios";

export const GetRoleApi = async (params) => {
  const response = await axios().get("/roles", { params });

  return response;
};

export const CreateRoleApi = async (data) => {
  const response = await axios().post("/roles", data);

  return response;
};

export const UpdateRoleApi = async (uuid, data) => {
  const response = await axios().put(`/roles/${uuid}`, data);

  return response;
};

export const DeleteRoleApi = async (uuid) => {
  const response = await axios().delete(`/roles/${uuid}`);

  return response;
};