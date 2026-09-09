import axios from "./axios";

// delivery charge
export const GetDeliveryChargeApi = async (params) => {
  const response = await axios().get("/delivery-charges", { params });

  return response;
};

export const CreateDeliveryChargeApi = async (data) => {
  const response = await axios().post("/delivery-charges", data);

  return response;
};

export const UpdateDeliveryChargeApi = async (uuid, data) => {
  const response = await axios().put(`/delivery-charges/${uuid}`, data);

  return response;
};

export const ChangeDeliveryChargeStatusApi = async (uuid) => {
  const response = await axios().delete(`/delivery-charges/${uuid}`);

  return response;
};