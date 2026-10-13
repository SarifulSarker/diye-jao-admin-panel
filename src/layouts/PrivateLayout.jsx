import {
  AppShell,
  Avatar,
  Badge,
  Burger,
  Code,
  Divider,
  Flex,
  Group,
  Image,
  ScrollArea,
  Skeleton,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { closeAllModals, modals } from "@mantine/modals";
import { IconLogout } from "@tabler/icons-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";
import NavbarLink from "../components/layouts/NavbarLink";

import NavbarLinks from "../components/layouts/NavbarLinks";
import COLORS from "../constants/Colors";
import { getInitialFromName, handleErrorResponse } from "../utils/utils";

import Logo from "../assets/adminpanel_logo.png";
import useResponsive from "../constants/responsive.js";
import { SignOutApi } from "../services/auth";
import { authActions } from "../store/reducers/authReducer";
import { userRolesInNormalForm } from "../constants/Const";
import { NotificationUtil } from "../utils/notifications";
import { useAuth } from "@/hooks/useAuth";

const PrivateLayout = () => {
  const [opened, { toggle }] = useDisclosure();

  const dispatch = useDispatch();

  const screenType = useResponsive();

  const appUser = useSelector((state) => state.auth.user);

  const navigate = useNavigate();

  const queryClient = useQueryClient();
  const { getDeiviceId } = useAuth();

  const openLogoutConfirmModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: <Text size="sm">Are you sure you want to logout?</Text>,
      labels: {
        confirm: "Confirm",
        cancel: "Cancel",
      },
      onCancel: () => {
        closeAllModals();
      },
      confirmProps: {
        color: COLORS.redMatt,
      },
      onConfirm: async () => {
        await signOutMutate();
        queryClient.invalidateQueries();
        closeAllModals();
      },
    });
  };

  const { mutate: signOutMutate, isLoading: isSigningOut } = useMutation({
    mutationFn: async () => await SignOutApi(),
    onSuccess: (data) => {
      dispatch(authActions.signout());
      NotificationUtil({
        title: "See you soon!",
        message: "You have been logged out successfully",
        success: true,
      });
      navigate("/");
    },
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  return (
    <AppShell
      header={{ height: 80 }}
      navbar={{ width: 220, breakpoint: "sm", collapsed: { mobile: !opened } }}
      padding="md"
    >
      {" "}
      <AppShell.Header>
        <Flex
          align="center"
          justify="space-between"
          px={screenType.isTablet ? "xs" : "md"}
          h="100%"
          w="100%"
        >
          <Group gap="sm" h="100%">
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            />

            <Image src={Logo} alt="Logo" h={80} w="auto" fit="contain" />
          </Group>

          <Flex gap={10} align="center">
            {appUser?.roleInfo?.role && !screenType?.isTablet ? (
              <Badge size="xs" color={COLORS.accentRgb}>
                {userRolesInNormalForm[appUser?.roleInfo?.role]}
              </Badge>
            ) : null}

            <Avatar
              color={COLORS.primary}
              radius="xl"
              onClick={openLogoutConfirmModal}
              style={{ cursor: "pointer" }}
            >
              {getInitialFromName(appUser?.name)}
            </Avatar>
          </Flex>
        </Flex>
      </AppShell.Header>
      <AppShell.Navbar p={"md"}>
        <AppShell.Section grow my="0" component={ScrollArea}>
          <NavbarLinks toggle={toggle} />
          {/* {Array(60)
            .fill(0)
            .map((_, index) => (
              <Skeleton key={index} h={28} mt="sm" animate={false} />
            ))} */}
        </AppShell.Section>
        <AppShell.Section>
          <Stack>
            <NavbarLink
              icon={IconLogout}
              label="Logout"
              onClick={() => openLogoutConfirmModal()}
              isLogout={true}
            />
          </Stack>
        </AppShell.Section>
      </AppShell.Navbar>
      <AppShell.Main
        style={{
          backgroundColor: COLORS.gray,
          position: "relative",
          overflowY: "auto",
          height:
            "calc(100vh - 80px)" /* header height বাদ দিয়ে full height */,
        }}
      >
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};

export default PrivateLayout;
