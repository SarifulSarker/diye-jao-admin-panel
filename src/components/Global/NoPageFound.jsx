import { Button, Center, Stack, Text, Title } from "@mantine/core";
import { IconError404 } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

const NoPageFound = () => {
  const navigate = useNavigate();

  return (
    <Center style={{ height: "100vh" }}>
      <Stack align="center" gap="md">
        <IconError404 size={80} color="#e85d04" />
        <Title order={1}>404 - Page Not Found</Title>
        <Text c="dimmed">The page you're looking for doesn't exist.</Text>
        <Button onClick={() => navigate("/dashboard")} color="#e85d04">
          Go to Dashboard
        </Button>
      </Stack>
    </Center>
  );
};

export default NoPageFound;
