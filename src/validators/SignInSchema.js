import * as yup from "yup";

export const SignInSchema = yup.object().shape({
  phone: yup.string().required("Phone Number is required"),
  password: yup.string().required("Password is required"),
});

export const NewPasswordSchema = yup.object().shape({
  NewPassword: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  confirmNewPassword: yup
    .string()
    .oneOf([yup.ref("NewPassword"), null], "Passwords must match")
    .required("Password is required"),
});

export const passwordResetPhoneNumber = yup.object().shape({
  identifier: yup.string().required("Phone Number is required"),
});

export const otpSchema = yup.object().shape({
  otp: yup.string().required("OTP is required"),
});
