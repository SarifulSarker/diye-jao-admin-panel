import { useEffect, useMemo, useState } from "react";
import {
  Select,
  Button,
  Stack,
  Text,
  Paper,
  SimpleGrid,
  Group,
  Divider,
} from "@mantine/core";
import { useQuery, useMutation } from "@tanstack/react-query";

import {
  GetMenuItemApi,
  SetHomepageFeaturedItemsApi,
} from "../../services/menu-item";

import { GetRestaurantApi } from "../../services/restaurant";

import { NotificationUtil } from "../../utils/notifications";
import { handleErrorResponse } from "../../utils/utils";

export default function HomepageFeaturedPicker() {
  const [slots, setSlots] = useState(
    Array(8)
      .fill(null)
      .map(() => ({
        restaurant: null,
        item: null,
      })),
  );

  // -----------------------------
  // Get Restaurants
  // -----------------------------
  const { data: restaurantData, isLoading: restaurantLoading } = useQuery({
    queryKey: ["restaurants-for-featured-picker"],
    queryFn: () => GetRestaurantApi({ pageLess: true }),
  });

  const restaurants = restaurantData?.data?.data ?? [];

  // -----------------------------
  // Get All Menu Items
  // -----------------------------
  const { data: menuData, isLoading: menuLoading } = useQuery({
    queryKey: ["all-menu-items-for-picker"],
    queryFn: () => GetMenuItemApi({ pageLess: true }),
  });

  const allItems = menuData?.data?.data ?? [];

  // -----------------------------
  // Pre-fill existing positions
  // -----------------------------
  useEffect(() => {
    if (!allItems.length) return;

    const preset = Array(8)
      .fill(null)
      .map(() => ({
        restaurant: null,
        item: null,
      }));

    allItems.forEach((item) => {
      if (item.homepagePosition) {
        const position = item.homepagePosition - 1;

        if (position >= 0 && position < 8) {
          preset[position] = {
            restaurant: item.restaurant?.uuid ?? null,
            item: item.uuid,
          };
        }
      }
    });

    setSlots(preset);
  }, [allItems]);

  // -----------------------------
  // Restaurant options
  // -----------------------------
  const restaurantOptions = restaurants.map((restaurant) => ({
    value: restaurant.uuid,
    label: restaurant.name,
  }));

  // -----------------------------
  // Get items by restaurant
  // -----------------------------
  const getItemsByRestaurant = (restaurantUuid) => {
    if (!restaurantUuid) return [];

    return allItems.filter((item) => item.restaurant?.uuid === restaurantUuid);
  };

  // -----------------------------
  // Save
  // -----------------------------
  const { mutate, isPending } = useMutation({
    mutationFn: () =>
      SetHomepageFeaturedItemsApi(
        slots.map((slot) => slot.item).filter(Boolean),
      ),

    onSuccess: (res) => {
      NotificationUtil({
        title: "Success",
        message: res.data.message,
        success: true,
      });
    },

    onError: (err) => handleErrorResponse(err),
  });

  // -----------------------------
  // Update restaurant
  // -----------------------------
  const handleRestaurantChange = (index, restaurantUuid) => {
    const updated = [...slots];

    updated[index] = {
      restaurant: restaurantUuid,
      item: null,
    };

    setSlots(updated);
  };

  // -----------------------------
  // Update menu item
  // -----------------------------
  const handleItemChange = (index, itemUuid) => {
    const updated = [...slots];

    updated[index] = {
      ...updated[index],
      item: itemUuid,
    };

    setSlots(updated);
  };

  // -----------------------------
  // Already selected items
  // -----------------------------
  const selectedItems = slots.map((slot) => slot.item).filter(Boolean);

  return (
    <Paper p="md" withBorder radius="md">
      <Group justify="space-between" mb="xs">
        <div>
          <Text fw={700} size="lg">
            Homepage Featured Items
          </Text>

          <Text size="sm" c="dimmed">
            Select up to 8 items to display on the homepage.
          </Text>
        </div>

        <Text size="sm" fw={600} c="dimmed">
          {selectedItems.length}/8 selected
        </Text>
      </Group>

      <Divider my="md" />

      <Stack gap="sm">
        {slots.map((slot, index) => {
          const restaurantItems = getItemsByRestaurant(slot.restaurant);

          const itemOptions = restaurantItems
            .filter(
              (item) =>
                !selectedItems.includes(item.uuid) || item.uuid === slot.item,
            )
            .map((item) => ({
              value: item.uuid,
              label: item.name,
            }));

          return (
            <Paper key={index} p="sm" withBorder radius="md" bg="gray.0">
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                {/* LEFT - RESTAURANT */}
                <Select
                  label={`Slot ${index + 1} — Restaurant`}
                  placeholder={
                    restaurantLoading
                      ? "Loading restaurants..."
                      : "Select restaurant"
                  }
                  data={restaurantOptions}
                  value={slot.restaurant}
                  onChange={(value) => handleRestaurantChange(index, value)}
                  searchable
                  clearable
                  disabled={restaurantLoading}
                  radius="md"
                />

                {/* RIGHT - MENU ITEM */}
                <Select
                  label="Menu Item"
                  placeholder={
                    !slot.restaurant
                      ? "Select restaurant first"
                      : menuLoading
                        ? "Loading items..."
                        : "Select menu item"
                  }
                  data={itemOptions}
                  value={slot.item}
                  onChange={(value) => handleItemChange(index, value)}
                  searchable
                  clearable
                  disabled={!slot.restaurant || menuLoading}
                  radius="md"
                  nothingFoundMessage="No items found"
                />
              </SimpleGrid>
            </Paper>
          );
        })}
      </Stack>

      <Group justify="flex-end" mt="lg">
        <Button
          loading={isPending}
          disabled={selectedItems.length === 0}
          onClick={() => mutate()}
          radius="md"
        >
          Save Featured Items
        </Button>
      </Group>
    </Paper>
  );
}
