import { MantineProvider, createTheme } from "@mantine/core";
import "@mantine/core/styles.css";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import "@mantine/notifications/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/carousel/styles.css";
import "@mantine/dropzone/styles.css";
import COLORS from "@/constants/Colors";

const theme = createTheme({
  breakpoints: {
    xs: "30em",
    sm: "48em",
    md: "64em",
    lg: "74em",
    xl: "90em",
  },
  components: {
    Button: {
      defaultProps: {
        radius: "md",
        color: COLORS.primary,
      },
    },
    Checkbox: {
      defaultProps: {
        color: COLORS.primary,
      },
    },
    Input: {
      defaultProps: {
        radius: "md",
        color: COLORS.primary,
      },
    },
    Badge: {
      defaultProps: {
        radius: "md",
        color: COLORS.primary,
      },
    },
    ActionIcon: {
      defaultProps: {
        radius: "md",
        color: COLORS.primary,
      },
    },
  },
});

const ThemeWrapper = ({ children }) => {
  return (
    <MantineProvider theme={theme}>
      <ModalsProvider>
        <Notifications position="top-center" />
        {children}
      </ModalsProvider>
    </MantineProvider>
  );
};

export default ThemeWrapper;
