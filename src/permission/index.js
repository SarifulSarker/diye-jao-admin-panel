export const hasPermission = ({
  userPermissions = {},
  permission,
  permissionModule,
}) => {
  return (
    Boolean(userPermissions[permissionModule]?.[permission]) ||
    Boolean(userPermissions["GLOBAL"]?.hasAllPermission)
  );
};

export const hasAllPermission = ({
  permissions,
  moduleName,
  userPermissions = {},
}) => {
  return permissions.every((permission) => {
    const currentModuleName =
      typeof permission === "string" ? moduleName : permission.moduleName;
    const currentPermission =
      typeof permission === "string" ? permission : permission.permission;

    return hasPermission({
      userPermissions,
      permission: currentPermission,
      permissionModule: currentModuleName,
    });
  });
};

export const hasAnyPermission = ({
  permissions,
  moduleName,
  userPermissions = {},
}) => {
  return permissions.some((permission) => {
    const currentModuleName =
      typeof permission === "string" ? moduleName : permission.moduleName;
    const currentPermission =
      typeof permission === "string" ? permission : permission.permission;

    return hasPermission({
      userPermissions,
      permission: currentPermission,
      permissionModule: currentModuleName,
    });
  });
};

export const AppPermissionModule = {
  DASHBOARD: "DASHBOARD",
  USER: "USER",
  SETTINGS: "SETTINGS",
  RESTAURANT: "RESTAURANT",
  MENU_ITEM: "MENU_ITEM",
  CATEGORY: "CATEGORY",
  ORDER: "ORDER",
  RIDER: "RIDER",
  DELIVERY_CHARGE: "DELIVERY_CHARGE",
  ROLE: "ROLE",
  OFFERS:"OFFERS"
};

export const ModulePermission = {
  CREATE: "CREATE",
  READ: "READ",
  UPDATE: "UPDATE",
  DELETE: "DELETE",
};

const makePermission = () => {
  return {
    CREATE: "CREATE",
    READ: "READ",
    UPDATE: "UPDATE",
    DELETE: "DELETE",
  };
};

export const AppPermissions = {
  [AppPermissionModule.USER]: makePermission(),
  [AppPermissionModule.ROLE]: makePermission(),
  [AppPermissionModule.RESTAURANT]: makePermission(),
  [AppPermissionModule.MENU_ITEM]: makePermission(),
  [AppPermissionModule.CATEGORY]: makePermission(),
  [AppPermissionModule.ORDER]: makePermission(),
  [AppPermissionModule.RIDER]: makePermission(),
  [AppPermissionModule.DELIVERY_CHARGE]: makePermission(),
};
