import { Stack } from "@mantine/core";
import React from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import navItems from "../../constants/NavItems";
import NavbarLink from "./NavbarLink";
import {
  hasPermission as hasPermissionUtil,
  ModulePermission,
} from "@/permission";
const NavbarLinks = ({ toggle }) => {
  const location = useLocation();
  const appUser = useSelector((state) => state.auth.user);
  const permissions = appUser?.roleInfo?.permissions || {};
  const hasAccess = (navItem) => {
    return hasPermissionUtil({
      userPermissions: permissions,
      permissionModule: navItem?.permissionModule,
      permission: navItem?.permissionName || ModulePermission.READ,
    });
  };

  return (
    <Stack justify="center" align="center" spacing="lg">
      <div
        style={{
          width: "100%",
        }}
      >
        {navItems.map((item, index) => {
          if (!hasAccess(item)) {
            return null;
          }
          let isActive = location.pathname
            .split("/")
            .includes(item.link?.split("/")[1]);
          if (item?.activeOn) {
            isActive = item.activeOn?.some((activeLink) =>
              location.pathname.split("/").includes(activeLink.split("/")[1]),
            );
          }
          return (
            <div
              key={index}
              style={{
                marginBottom: 15,
              }}
            >
              <NavbarLink
                active={isActive}
                icon={item.icon}
                label={item.label}
                // onClick={() => navigate(item.link)}
                link={item.link}
                toggle={toggle}
              />
            </div>
          );
        })}
      </div>
    </Stack>
  );
};

export default NavbarLinks;
