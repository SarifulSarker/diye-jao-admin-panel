import { Card, Flex, SimpleGrid, Space, Stack, Title } from "@mantine/core";
import {
  IconArticle,
  IconBug,
  IconDeviceMobileDown,
  IconMapPin,
  IconPackages,
  IconLogs,
  IconServerBolt,
  IconUser,
  IconUsers,
  IconUsersGroup,
  IconLocation,
} from "@tabler/icons-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import * as urls from "../../constants/AppUrls";
import COLORS from "../../constants/Colors";

const PAGE_TITLE = "Settings";

const tabs = [
  {
    label: "Users",
    icon: IconUsers,
    link: urls.USERS,
    disabled: false,
  },

  {
    label: "Logs",
    icon: IconArticle,
    link: urls.ACTION_LOGS,
    disabled: false,
  },
  {
    label: "Error Logs",
    icon: IconBug,
    link: urls.ERROR_LOGS,
    disabled: false,
  },
  {
    label: "Roles",
    icon: IconUser,
    link: urls.ROLES,
    disabled: false,
  },
];

const SettingsManagement = () => {
  useEffect(() => {
    document.title = "Settings | দিয়ে Jao - Admin";
  }, []);
  return (
    <div>
      <Title order={1} size="h2">
        {PAGE_TITLE}
      </Title>
      <Space h="lg" />

      <SimpleGrid
        cols={{ base: 1, sm: 2, md: 3, lg: 4 }}
        spacing={{ base: 10, sm: "xl" }}
        verticalSpacing={{ base: "md", sm: "xl" }}
      >
        {tabs.map((tab, index) => {
          return (
            <Link
              to={tab.disabled ? "#" : tab.link}
              key={index}
              style={{
                textDecoration: "none",
                flexBasis: "300px",
                flexGrow: 1,
              }}
            >
              <Card
                key={index}
                shadow="xs"
                padding="xl"
                radius="md"
                withBorder
                sx={{
                  height: "150px",
                  transition: "transform 0.3s", // Add a smooth transition
                  backgroundColor: tab.disabled ? COLORS.gray : COLORS.white,
                  ":hover": {
                    transform: "scale(1.1)", // Scale to 1.1 on hover
                    backgroundColor: tab.disabled
                      ? COLORS.gray
                      : COLORS.primary,
                    color: tab.disabled ? COLORS.black : COLORS.white,
                  },
                }}
              >
                <Flex
                  justify="space-between"
                  align="center"
                  gap={20}
                  sx={{
                    height: "100%",
                  }}
                >
                  <tab.icon size="4em" />
                  <Stack spacing="xs">
                    <Title order={1} size="h2">
                      {tab.label}
                    </Title>
                  </Stack>
                </Flex>
              </Card>
            </Link>
          );
        })}
      </SimpleGrid>
    </div>
  );
};

export default SettingsManagement;
