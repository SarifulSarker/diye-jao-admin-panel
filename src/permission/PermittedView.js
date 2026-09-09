import { useHasPermission } from "./useHasPermission";

const PermittedView = ({
  children,
  permissionModule,
  permission,
  unauthorizedView = null,
}) => {
  const hasPermission = useHasPermission(permissionModule, permission);

  if (!hasPermission) {
    return unauthorizedView;
  }

  return children;
};

export default PermittedView;
