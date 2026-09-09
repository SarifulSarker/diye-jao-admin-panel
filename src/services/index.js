import axios from "./axios";

export const GET = async (url, params) => {
  const response = await axios().get(url, {
    params: params,
  });
  return response.data;
};

export const POST = async (url, data) => {
  const response = await axios().post(url, data);
  return response.data;
};

export const PUT = async (url, data) => {
  const response = await axios().put(url, data);
  return response.data;
};

export const PATCH = async (url, data) => {
  const response = await axios().patch(url, data);
  return response.data;
};

export const DELETE = async (url) => {
  const response = await axios().delete(url);
  return response.data;
};
