import { useSelector } from "react-redux";
import {
  hasAnyPermission as hasAnyPermissionUtil,
  hasPermission as hasPermissionUtil,
  hasAllPermission as hasAllPermissionUtil,
} from ".";

export const useHasPermission = (permissionModule, permissionName) => {
  const appUser = useSelector((state) => state.auth.user);
  const permissions = appUser?.roleInfo?.permissions || {};
  const hasPermission = permissionModule
    ? hasPermissionUtil({
        userPermissions: permissions,
        permissionModule: permissionModule,
        permission: permissionName,
      })
    : true;

  return hasPermission;
};

export const useHasAnyPermission = (permissions = [], permissionName) => {
  const appUser = useSelector((state) => state.auth.user);
  const userPermissions = appUser?.roleInfo?.permissions || {};
  const hasPermission =
    permissions?.length > 0
      ? hasAnyPermissionUtil({
          userPermissions: userPermissions,
          permissions: permissions,
          moduleName: permissionName,
        })
      : true;

  return hasPermission;
};

export const useHasAllPermission = (permissions = [], permissionName) => {
  const appUser = useSelector((state) => state.auth.user);
  const userPermissions = appUser?.roleInfo?.permissions || {};
  const hasPermission =
    permissions?.length > 0
      ? hasAllPermissionUtil({
          userPermissions: userPermissions,
          permissions: permissions,
          moduleName: permissionName,
        })
      : true;

  return hasPermission;
};
