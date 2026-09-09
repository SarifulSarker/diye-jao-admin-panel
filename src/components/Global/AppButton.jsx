import { Button } from "@mantine/core";
import React from "react";
import COLORS from "../../constants/Colors";
import { hexToRgba } from "../../utils/utils";

// const btnType = ["create", "back"];

const AppButton = ({
  btnText = "Click Me",
  btnColor = hexToRgba(COLORS.secondary),
  textColor = COLORS.white,
  btnType,
  isLoading = false,
  ...otherProps
}) => {
  switch (btnType) {
    case "create":
      return (
        <Button
          color={hexToRgba(COLORS.primary)}
          loading={isLoading}
          {...otherProps}
          style={{
            ...otherProps?.style,
            color: otherProps?.disabled ? "gray" : hexToRgba(COLORS.secondary),
          }}
        >
          {btnText}
        </Button>
      );
    case "back":
      return (
        <Button
          color={hexToRgba(COLORS.secondary)}
          loading={isLoading}
          {...otherProps}
          style={{
            ...otherProps?.style,
            color: otherProps?.disabled ? "gray" : hexToRgba(COLORS.secondary),
          }}
          variant="outline"
        >
          {btnText}
        </Button>
      );
    default:
      return (
        <Button
          color={btnColor}
          loading={isLoading}
          {...otherProps}
          style={{
            ...otherProps?.style,
            color: otherProps?.disabled ? "gray" : textColor,
          }}
        >
          {btnText}
        </Button>
      );
  }
};

export default AppButton;
