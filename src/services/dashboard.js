import axios from "./axios";

export const GetOrderStatsApi = async () => {
  const response = await axios().get("/dashboard/order-stats");

  return response;
};

export const GetDashboardCountsApi = async () => {
  const response = await axios().get("/dashboard/counts");

  return response;
};

export const GetRestaurantWiseSellApi = async () => {
  const response = await axios().get("/dashboard/restaurant-wise-sell");

  return response;
};