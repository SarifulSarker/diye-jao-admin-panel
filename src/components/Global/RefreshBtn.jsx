import { ActionIcon, Button, Tooltip } from "@mantine/core";
import React from "react";
import COLORS from "../../constants/Colors";
import { IconRefresh } from "@tabler/icons-react";
import useResponsive from "../../utils/useResponsive";

const RefreshBtn = ({
  handleRefresh,
  size = "lg",
  tooltipLabel = "Refresh",
}) => {
  return (
    <Tooltip label={tooltipLabel}>
      <ActionIcon
        size={size}
        onClick={() => {
          handleRefresh();
        }}
        style={{
          backgroundColor: COLORS.accent,
        }}
        variant="filled"
      >
        <IconRefresh size={18} />
      </ActionIcon>
    </Tooltip>
  );
};

export default RefreshBtn;
