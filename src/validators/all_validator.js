import * as yup from "yup";

export const restaurantSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  address: yup.string().required("Address is required"),
  // logoUrl: yup.string().url("Must be a valid URL").nullable().notRequired(),
  isOpen: yup.boolean().required("Open status is required"),
});


// Category


export const categorySchema = yup.object().shape({
  name: yup.string().required("Name is required"),
});


export const subCategorySchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  parentId: yup.number().required("Parent category is required"),
});

export const deliveryChargeSchema = yup.object().shape({
  areaName: yup.string().required("Area name is required"),
  charge: yup
    .number()
    .typeError("Charge must be a number")
    .min(0, "Charge cannot be negative")
    .required("Delivery charge is required"),
});


export const menuItemSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  price: yup
    .number()
    .typeError("Price must be a number")
    .min(0, "Price cannot be negative")
    .required("Price is required"),
  restaurantId: yup.string().required("Restaurant is required"),
  discountValue: yup
    .number()
    .typeError("Discount must be a number")
    .nullable()
    .notRequired()
    .test(
      "max-percentage",
      "Percentage discount cannot exceed 100",
      function (value) {
        if (this.parent.discountType !== "PERCENTAGE") return true;
        return !value || value <= 100;
      },
    ),
});


export const createUserSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  phone: yup
    .string()
    .matches(/^01[3-9]\d{8}$/, "Enter a valid Bangladeshi phone number")
    .required("Phone is required"),
  email: yup.string().email("Enter a valid email").nullable().notRequired(),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export const updateUserSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  phone: yup
    .string()
    .matches(/^01[3-9]\d{8}$/, "Enter a valid Bangladeshi phone number")
    .required("Phone is required"),
  email: yup.string().email("Enter a valid email").nullable().notRequired(),
});