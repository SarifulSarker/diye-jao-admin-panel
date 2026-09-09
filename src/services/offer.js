// services/offer.js

import axios from "./axios";

export const GetOffersApi = async (params) => {
  const response = await axios().get("/offers", { params });
  return response;
};

export const GetActiveOfferApi = async () => {
  const response = await axios().get("/offers/active");
  return response;
};

export const CreateOfferApi = async (data) => {
  const response = await axios().post("/offers", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response;
};

export const UpdateOfferApi = async (id, data) => {
  const response = await axios().put(`/offers/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response;
};

export const ActivateOfferApi = async (id) => {
  const response = await axios().put(`/offers/${id}/activate`);
  return response;
};

export const DeactivateOfferApi = async (id) => {
  const response = await axios().put(`/offers/${id}/deactivate`);
  return response;
};

export const DeleteOfferApi = async (id) => {
  const response = await axios().delete(`/offers/${id}`);
  return response;
};