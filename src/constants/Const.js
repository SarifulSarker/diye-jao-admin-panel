export const userRoles = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  MANAGER: "MANAGER",
};

export const userRolesInNormalForm = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Admin",
  MANAGER: "Manager",
};

export const userWeights = {
  SUPER_ADMIN: 10,
  ADMIN: 8,
  MANAGER: 6,
  USER: 1,
};

export const userStatus = {
  ACTIVE: "ACTIVE",
  PENDING: "PENDING",
  INACTIVE: "INACTIVE",
  BANNED: "BANNED",
};

export const orderStatus = {
  PENDING: "PENDING",
 
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
};

export const orderStatusColorMap = {
  PENDING: "yellow",
  CONFIRMED: "blue",
  PREPARING: "orange",
  PICKED_UP: "cyan",
  ON_THE_WAY: "indigo",
  DELIVERED: "green",
  CANCELLED: "red",
};

export const restaurantStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  SUSPENDED: "SUSPENDED",
};
