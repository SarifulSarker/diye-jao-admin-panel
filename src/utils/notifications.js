import { notifications } from "@mantine/notifications";
import classes from "./notifications.module.css";

const overrideValues = {
  "Forbidden resource": "Unauthorized",
};

export const NotificationUtil = ({
  success,
  color,
  title,
  message,
  autoClose = 3000,
}) => {
  notifications.show({
    color: success ? (color ? color : "green") : "red",
    title: overrideValues[title] || title || "Error",
    message: message || "Something went wrong!",
    autoClose: autoClose,
    classNames: classes,
  });
};

export const Notify = ({
  success,
  color,
  title,
  message,
  autoClose = 3000,
}) => {
  let finalTitle = title;
  let finalMessage = message || "Something went wrong!";
  if (overrideValues[message]) {
    finalMessage = overrideValues[message];
  }
  if (title && overrideValues[title]) {
    finalTitle = overrideValues[title];
  } else if (!success && !title) {
    finalTitle = "Error";
  } else if (success && !title) {
    finalTitle = "Success";
  }
  notifications.show({
    color: success ? (color ? color : "green") : "red",
    title: finalTitle,
    message: finalMessage,
    autoClose: autoClose,
    classNames: classes,
  });
};
