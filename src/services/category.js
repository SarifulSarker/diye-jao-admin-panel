import axios from "./axios";

// category
export const GetCategoryApi = async (params) => {
  const response = await axios().get("/categories", { params });

  return response;
};

export const CreateCategoryApi = async (data) => {
  const response = await axios().post("/categories", data);

  return response;
};

export const UpdateCategoryApi = async (uuid, data) => {
  const response = await axios().put(`/categories/${uuid}`, data);

  return response;
};

export const DeleteCategoryApi = async (uuid) => {
  const response = await axios().delete(`/categories/${uuid}`);

  return response;
};