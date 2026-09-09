import { Paper, Stack, Text, Skeleton, Group, ThemeIcon } from "@mantine/core";

const StatCard = ({ icon: Icon, label, value, color, loading, suffix }) => (
  <Paper shadow="sm" p="lg" radius="md" withBorder>
    <Group justify="space-between" align="flex-start">
      <Stack gap={4} style={{ flex: 1 }}>
        <Text size="sm" c="dimmed" fw={500}>
          {label}
        </Text>

        {loading ? (
          <Skeleton height={28} width="70%" mt={4} />
        ) : (
          <Text size="xl" fw={800}>
            {value}
            {suffix && (
              <Text component="span" size="sm" c="dimmed" ml={4}>
                {suffix}
              </Text>
            )}
          </Text>
        )}
      </Stack>

      <ThemeIcon
        size={44}
        radius="md"
        variant="light"
        color={color || "orange"}
      >
        <Icon size={22} />
      </ThemeIcon>
    </Group>
  </Paper>
);

export default StatCard;
