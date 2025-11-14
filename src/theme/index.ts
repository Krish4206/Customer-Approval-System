import { extendTheme } from "@chakra-ui/react";

const colors = {
  axis: {
    50: "#f9eef1",
    100: "#f2d6db",
    300: "#bf8b96",
    500: "#8b1538",
    700: "#6b102a",
    900: "#3e0714",
  },
  accent: {
    500: "#00a8a8",
  },
  bg: {
    surface: "#eceff1",
    card: "#ffffff",
  },
};

const components = {
  Button: {
    variants: {
      axisPrimary: {
        bg: "axis.500",
        color: "white",
        _hover: { bg: "axis.700" },
      },
      axisOutline: {
        bg: "transparent",
        color: "axis.500",
        border: "1px solid",
        borderColor: "rgba(139,21,56,0.12)",
        _hover: { bg: "rgba(139,21,56,0.04)" },
      },
    },
  },
  Badge: {
    variants: {
      approved: { bg: "green.400", color: "white" },
      pending: { bg: "orange.300", color: "gray.900" },
      rejected: { bg: "red.400", color: "white" },
    },
  },
};

const fonts = {
  heading:
    'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
  body: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
};

const styles = {
  global: {
    body: {
      bg: "bg.surface",
      color: "gray.800",
      WebkitFontSmoothing: "antialiased",
    },
  },
};

const theme = extendTheme({ colors, components, fonts, styles });

export default theme;
