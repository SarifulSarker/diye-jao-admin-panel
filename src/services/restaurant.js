import axios from "./axios";

// restaurant
export const GetRestaurantApi = async (params) => {
  const response = await axios().get("/restaurants", { params });

  return response;
};

export const CreateRestaurantApi = async (data) => {
  const response = await axios().post("/restaurants", data);

  return response;
};

export const UpdateRestaurantApi = async (uuid, data) => {
  const response = await axios().put(`/restaurants/${uuid}`, data);

  return response;
};

export const ChangeRestaurantStatusApi = async (uuid) => {
  const response = await axios().delete(`/restaurants/${uuid}`);

  return response;
};