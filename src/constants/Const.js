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

export const logRefTypes = [
  { label: "Ticket Management", value: "TICKET_MANAGEMENT" },
  { label: "Auth Management", value: "AUTH_MANAGEMENT" },
  { label: "Client Management", value: "CLIENT_MANAGEMENT" },
  { label: "Project Management", value: "PROJECT_MANAGEMENT" },
  { label: "User Management", value: "USER_MANAGEMENT" },
];

export const actionTypes = [
  { label: "Create", value: "CREATE" },
  { label: "Update", value: "UPDATE" },
  { label: "Delete", value: "DELETE" },
  { label: "Login", value: "LOGIN" },
  { label: "Logout", value: "LOGOUT" },
  { label: "Reset Password", value: "RESET_PASSWORD" },
  { label: "Assign Support", value: "ASSIGN_SUPPORT" },
  { label: "Unassign Support", value: "UNASSIGN_SUPPORT" },
  { label: "Change Status", value: "STATUS_CHANGE" },
];
