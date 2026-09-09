import { Flex, Text, Tooltip, UnstyledButton, rem } from "@mantine/core";
import React from "react";
import { Link } from "react-router-dom";
import COLORS from "../../constants/Colors";
import { useHover } from "@mantine/hooks";
import useResponsive from "../../constants/responsive";

const NavbarLink = ({
  icon: Icon,
  label,
  active,
  onClick,
  link,
  toggle,
  isLogout = false,
}) => {
  const { hovered, ref } = useHover();

  const { isMobile } = useResponsive();

  return (
    // <Tooltip label={label} position="right" transitionProps={{ duration: 0 }}>
    <Tooltip
      label={label}
      position={isMobile ? "bottom" : "right"}
      transitionProps={{ duration: 0 }}
    >
      <Link
        to={link}
        style={{
          textDecoration: "none",
        }}
      >
        <UnstyledButton
          ref={ref}
          onClick={() => {
            if (!isLogout) {
              toggle();
            }
            if (onClick) {
              onClick();
            }
          }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            padding: rem(10),
            borderRadius: rem(5),
            backgroundColor:
              label == "Logout"
                ? COLORS.redMatt
                : active
                  ? COLORS.accent
                  : hovered
                    ? COLORS.accent
                    : COLORS.gray,
            color:
              label == "Logout" ? "#fff" : active || hovered ? "white" : "#222",
          }}
        >
          <Flex gap={10} align="center">
            <Icon size="1.5rem" stroke={1.5} />
            {isMobile && <Text>{label}</Text>}
          </Flex>
        </UnstyledButton>
      </Link>
    </Tooltip>

    //{" "}
  );
};

export default NavbarLink;
