import axios from "./axios";

export const GetOrderApi = async (params) => {
  const response = await axios().get("/orders", { params });

  return response;
};

export const UpdateOrderStatusApi = async (uuid, data) => {
  const response = await axios().patch(`/orders/${uuid}/status`, data);

  return response;
};