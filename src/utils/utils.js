import dayjs from "dayjs";
import COLORS from "../constants/Colors";
import {
  
  
  userStatus,
} from "../constants/Const";
import { NotificationUtil } from "./notifications";
import relativeTime from "dayjs/plugin/relativeTime";
import duration from "dayjs/plugin/duration";

export const isArrayAndHasContent = (arr) => {
  return Array.isArray(arr) && arr.length > 0;
};

export const isObjectAndHasProperties = (obj) => {
  return obj !== null && typeof obj === "object" && Object.keys(obj).length > 0;
};

export const handleErrorResponse = (err) => {
  const { data } = err?.response;

  //TODO handle alagantaly
  NotificationUtil({
    success: false,
    title: data?.message ? data?.message : "Something went wrong",
    message: " ",
  });
};

export const getInitialFromName = (name) => {
  if (typeof name !== "string" || name.length === 0) {
    return null;
  }

  const split = name.split(" ");
  let initials = "";

  for (let i = 0; i < split.length; i++) {
    if (initials.length === 3) {
      break;
    }

    initials += split[i][0];
  }

  return initials.toUpperCase();
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
  }).format(amount);
};




export const ticketStatusColorMapper = (status) => {
  switch (status) {
    case ticketStatus.NEW:
      return COLORS.blue;
    case ticketStatus.IN_QUEUE:
      return COLORS.orange;
    case ticketStatus.IN_PROGRESS:
      return COLORS.lightGreen;
    case ticketStatus.IN_REVIEW:
      return COLORS.accent;
    case ticketStatus.CLOSED:
      return COLORS.green;
    case ticketStatus.ON_HOLD:
      return COLORS.yellow;
    default:
      return COLORS.gray;
  }
};




export const hexToRgba = (hex, alpha) => {
  // Remove the # if it's there
  hex = hex.replace("#", "");

  // Parse the hex values for red, green, and blue
  var r = parseInt(hex.substring(0, 2), 16);
  var g = parseInt(hex.substring(2, 4), 16);
  var b = parseInt(hex.substring(4, 6), 16);

  // If alpha is not provided, set it to 1
  if (alpha === undefined) {
    alpha = 1;
  }

  // Convert the values to the RGBA string format
  var rgba = "rgba(" + r + ", " + g + ", " + b + ", " + alpha + ")";

  return rgba;
};

export const userStatusColorMapper = (status) => {
  switch (status) {
    case userStatus.ACTIVE:
      return COLORS.green;
    case userStatus.PENDING:
      return COLORS.orange;
    case userStatus.INACIVE:
      return COLORS.red;
    case userStatus.BANNED:
      return COLORS.black;
    default:
      return COLORS.gray;
  }
};

export function bytesToSize(bytes) {
  if (bytes >= 1024 * 1024) {
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  } else if (bytes >= 1024) {
    return (bytes / 1024).toFixed(2) + " KB";
  } else {
    return bytes + " bytes";
  }
}

export const downloadAttachment = (file) => {
  // Create a hidden anchor element
  const anchor = document.createElement("a");
  anchor.style.display = "none";

  // Add the download attribute and set the href to the file URL
  anchor.setAttribute("download", "file.txt");
  anchor.setAttribute("href", file?.filePath);

  // Append the anchor to the body
  document.body.appendChild(anchor);

  // Simulate a click on the anchor to trigger the download
  anchor.click();

  // Remove the anchor from the DOM
  document.body.removeChild(anchor);
};

export const downloadImageAttachment = (imageUrl, imageName) => {
  // Create a new XMLHttpRequest
  const xhr = new XMLHttpRequest();
  xhr.open("GET", imageUrl, true);
  xhr.responseType = "blob"; // Set the responseType to 'blob'

  xhr.onload = function () {
    if (xhr.status === 200) {
      // Get the content type from the response headers
      const contentType = xhr.getResponseHeader("content-type");

      // Create a blob from the response
      const blob = new Blob([xhr.response], { type: contentType });

      // Create a URL from the blob
      const url = window.URL.createObjectURL(blob);

      // Create a hidden anchor element
      const anchor = document.createElement("a");
      anchor.style.display = "none";

      // Add the download attribute and set the href to the object URL
      anchor.setAttribute("download", imageName);
      anchor.setAttribute("href", url);

      // Append the anchor to the body
      document.body.appendChild(anchor);

      // Simulate a click on the anchor to trigger the download
      anchor.click();

      // Remove the anchor and revoke the object URL from the DOM
      document.body.removeChild(anchor);
      window.URL.revokeObjectURL(url);
    }
  };

  xhr.send();
};

export function formatDateWithTime(inputDate) {
  // Create a Date object from the input string
  const date = new Date(inputDate);

  // Get the day of the month
  const day = date.getDate();

  // Get the month name
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const month = monthNames[date.getMonth()];

  // Get the hour and minute
  let hour = date.getHours();
  const minute = (date.getMinutes() < 10 ? "0" : "") + date.getMinutes();

  // Determine 'am' or 'pm' and convert hour to 12-hour format
  const amPm = hour >= 12 ? "pm" : "am";
  hour = hour % 12 || 12; // Convert 0 to 12 for 12-hour format

  // Format the output string
  const formattedDate = `${day} ${month}, ${hour}.${minute} ${amPm}`;

  return formattedDate;
}

export const HumanizeDuration = (
  currentTime,
  prevTime,
  format = [],
  shortHand = true,
) => {
  //duration : number in milliseconds
  //format: array that includes the timestamps required.
  //format example: ['hour', 'minute', 'second]
  //shortHand is for hrs or hours

  dayjs.extend(duration);
  dayjs.extend(relativeTime);

  if (currentTime === null || prevTime === null) {
    return "--:--:--";
  }

  let inMilliseconds = null;
  let inSeconds = null;
  let inMinutes = null;
  let inHours = null;

  const start = dayjs(currentTime);
  const end = dayjs(prevTime);
  const durationData = start.diff(end);

  if (format.length > 0) {
    if (
      format.includes("hour") ||
      format.includes("hours") ||
      format.includes("HOUR") ||
      format.includes("HOURS")
    ) {
      inHours = dayjs.duration(durationData).hours();
    }
    if (
      format.includes("minute") ||
      format.includes("minutes") ||
      format.includes("MINUTE") ||
      format.includes("MINUTES")
    ) {
      inMinutes = dayjs.duration(durationData).minutes();
    }
    if (
      format.includes("second") ||
      format.includes("seconds") ||
      format.includes("SECOND") ||
      format.includes("SECONDS")
    ) {
      inSeconds = dayjs.duration(durationData).seconds();
    }
    if (
      format.includes("millisecond") ||
      format.includes("milliseconds") ||
      format.includes("MILLISECOND") ||
      format.includes("MILLISECONDS")
    ) {
      inMilliseconds = dayjs.duration(durationData).milliseconds();
    }
  } else {
    inMilliseconds = dayjs.duration(durationData).milliseconds();
    inSeconds = dayjs.duration(durationData).seconds();
    inMinutes = dayjs.duration(durationData).minutes();
    inHours = dayjs.duration(durationData).hours();
  }

  if (shortHand) {
    return `${inHours ? inHours + " hr" : ""} ${
      inMinutes ? inMinutes + " min" : ""
    } ${inSeconds ? inSeconds + " sec" : ""} ${
      inMilliseconds ? inMilliseconds + " ms" : ""
    }`;
  } else {
    return `${inHours ? inHours + " hours" : ""} ${
      inMinutes ? inMinutes + " minutes" : ""
    } ${inSeconds ? inSeconds + " seconds" : ""} ${
      inMilliseconds ? inMilliseconds + " milliseconds" : ""
    }`;
  }
};

export const normalizeUnderscoreText = (str) => {
  // Check if the input string is empty or not a string
  if (typeof str !== "string" || str.length === 0) {
    return "Invalid input";
  }

  // Split the string based on underscores
  let words = str.split("_");

  // Capitalize the first letter of each word
  words = words.map(
    (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
  );

  // Join the words with a space
  return words.join(" ");
};

export function hasCrossedCurrentDate(compareDateStr, status) {
  if (!compareDateStr) return false;

  // Convert the compareDateStr to a Date object
  const compareDate = new Date(compareDateStr);

  // Get the current date
  const currentDate = new Date();

  if (
    status !== "CLOSED" &&
    status !== "ON_HOLD" &&
    compareDate < currentDate
  ) {
    return true;
  }

  // Compare the two dates
  return false;
}

//service worker utils
export const checkPermission = () => {
  if (!("serviceWorker" in navigator)) {
    throw new Error("No Service Worker support!");
  }

  if (!("PushManager" in window)) {
    throw new Error("No Push API Support!");
  }
};

export const registerSw = async () => {
  const registration = await navigator.serviceWorker.register(
    import.meta.env.MODE === "production" || import.meta.env.MODE === "staging"
      ? "/sw.js"
      : "/dev-sw.js?dev-sw",
  );
  return registration;
};

export const requestNotificationPermission = async () => {
  const permission = await Notification.requestPermission();

  if (permission !== "granted") {
    throw new Error("Permission not granted for Notification");
  }
  if (permission === "granted") {
    await registerSw();
  }
};

export const requestNotificationPermissionWithButton = async () => {
  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    NotificationUtil({
      title: "Notification Permission",
      message: "Notification permission granted successfully",
      success: true,
    });
    await registerSw();
  } else {
    NotificationUtil({
      title: "Notification Permission",
      message:
        "Notification permission denied. Please allow it from the browser settings",
      success: false,
    });
  }
};

export const adaptiveTextFromFront = (text) => {
  return text;
};

export const adaptiveText = (text) => {
  if (!text) return "N/A";

  if (text.length > 25) {
    // Get the first 10 characters
    let firstPart = text.slice(0, 10);
    // Get the last 7 characters
    let lastPart = text.slice(-7);
    // Combine them with "..." in the middle
    return `${firstPart}...${lastPart}`;
  }

  return text;
};

export const convertTextToSimpleFormat = (text) => {
  if (!text) return "N/A";

  if (text.includes("_")) {
    // Split the text by underscore, capitalize each part, and join with spaces
    return text
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  } else {
    // If no underscores, convert the first letter to uppercase and the rest to lowercase
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }
};

export const HumanizeDuration2 = (
  durationData,
  format = [],
  shortHand = true,
) => {
  //duration : number in milliseconds
  //format: array that includes the timestamps required.
  //format example: ['hour', 'minute', 'second]
  //shortHand is for hrs or hours

  dayjs.extend(duration);
  dayjs.extend(relativeTime);

  let inMilliseconds = null;
  let inSeconds = null;
  let inMinutes = null;
  let inHours = null;

  if (format.length > 0) {
    if (
      format.includes("hour") ||
      format.includes("hours") ||
      format.includes("HOUR") ||
      format.includes("HOURS")
    ) {
      inHours = dayjs.duration(durationData).hours();
    }
    if (
      format.includes("minute") ||
      format.includes("minutes") ||
      format.includes("MINUTE") ||
      format.includes("MINUTES")
    ) {
      inMinutes = dayjs.duration(durationData).minutes();
    }
    if (
      format.includes("second") ||
      format.includes("seconds") ||
      format.includes("SECOND") ||
      format.includes("SECONDS")
    ) {
      inSeconds = dayjs.duration(durationData).seconds();
    }
    if (
      format.includes("millisecond") ||
      format.includes("milliseconds") ||
      format.includes("MILLISECOND") ||
      format.includes("MILLISECONDS")
    ) {
      inMilliseconds = dayjs.duration(durationData).milliseconds();
    }
  } else {
    inMilliseconds = dayjs.duration(durationData).milliseconds();
    inSeconds = dayjs.duration(durationData).seconds();
    inMinutes = dayjs.duration(durationData).minutes();
    inHours = dayjs.duration(durationData).hours();
  }

  if (shortHand) {
    return `${inHours ? inHours + " hr" : ""} ${
      inMinutes ? inMinutes + " min" : ""
    } ${inSeconds ? inSeconds + " sec" : ""} ${
      inMilliseconds ? inMilliseconds + " ms" : ""
    }`;
  } else {
    return `${inHours ? inHours + " hours" : ""} ${
      inMinutes ? inMinutes + " minutes" : ""
    } ${inSeconds ? inSeconds + " seconds" : ""} ${
      inMilliseconds ? inMilliseconds + " milliseconds" : ""
    }`;
  }
};
