import {
  Paper,
  TextInput,
  PasswordInput,
  Checkbox,
  Button,
  Text,
  Image,
} from "@mantine/core";
import Logo from "../../assets/adminpanel_logo.png";
import classes from "../../styles/SignIn.module.css";
import { Link, useNavigate } from "react-router-dom";
import { useForm, yupResolver } from "@mantine/form";
import { SignInSchema } from "../../validators/SignInSchema";
import { useDispatch } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import { SignInApi } from "../../services/auth";
import { authActions } from "../../store/reducers/authReducer";
import { NotificationUtil } from "../../utils/notifications";
import { handleErrorResponse } from "../../utils/utils";

const SingIn = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const form = useForm({
    initialValues: {
      phone: "",
      password: "",
    },

    validate: yupResolver(SignInSchema),
  });

  const { mutate: signInMutate, isLoading: isSigningIn } = useMutation({
    mutationFn: async (values) => {
      return await SignInApi(values);
    },

    onSuccess: (data) => {
      const loginData = data.data.data;

      dispatch(
        authActions.signin({
          user: loginData.user,
          accessToken: loginData.tokenId,
          refreshToken: loginData.refreshTokenId,
        }),
      );

      NotificationUtil({
        success: true,
        title: `Welcome back ${loginData.user.name}!`,
        message: " ",
      });

      navigate("/dashboard");
    },

    onError: (error) => {
      handleErrorResponse(error);

      if (
        error.response?.status === 403 &&
        error.response?.data?.data?.isPasswordResetRequired === true
      ) {
        navigate("/reset-password");
      }
    },
  });

  const handleSignIn = (values) => {
    signInMutate(values);
  };
  return (
    <div className={classes.wrapper}>
      <div className={classes.backgroundShapeOne} />
      <div className={classes.backgroundShapeTwo} />

      <Paper className={classes.formCard} radius="xl">
        <div className={classes.logo}>
          <Image src={Logo} />
        </div>

        <div className={classes.header}>
          <Text className={classes.welcome}>Welcome back 👋</Text>

          <Text className={classes.subtitle}>
            Login to your Diye Jao admin account
          </Text>
        </div>

        <form onSubmit={form.onSubmit(handleSignIn)}>
          <TextInput
            label="Phone Number"
            placeholder="01XXXXXXXXX"
            size="md"
            radius="md"
            classNames={{
              input: classes.input,
              label: classes.label,
            }}
            {...form.getInputProps("phone")}
          />

          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            mt="lg"
            size="md"
            radius="md"
            classNames={{
              input: classes.input,
              label: classes.label,
            }}
            {...form.getInputProps("password")}
          />

          <div className={classes.options}>
            <Checkbox label="Keep me logged in" size="sm" />

            <Link to="/reset-password" className={classes.forgot}>
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            fullWidth
            mt="xl"
            size="md"
            radius="md"
            className={classes.loginButton}
            loading={isSigningIn}
            disabled={isSigningIn}
          >
            Sign In
          </Button>
        </form>

        <div className={classes.divider}>
          <span />
          <Text>Diye Jao Admin</Text>
          <span />
        </div>

        <Text className={classes.footerText}>
          Food delivery management made simple
        </Text>
      </Paper>
    </div>
  );
};

export default SingIn;
