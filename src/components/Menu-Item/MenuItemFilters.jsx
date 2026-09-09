import { Button, Flex, Group, Select } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { GetRestaurantApi } from "../../services/restaurant";
import { GetCategoryApi } from "../../services/category";
import useResponsive from "../../constants/responsive";
import { handleErrorResponse } from "../../utils/utils";
import RefreshBtn from "../Global/RefreshBtn";
import SearchInput from "../Global/SearchInput";

const MenuItemFilters = ({
  handleRefresh,
  handleSearch,
  invokingRefreshForSearchInput,
  restaurantFilter,
  setRestaurantFilter,
  categoryFilter,
  setCategoryFilter,
  openModal,
}) => {
  const { isLaptop } = useResponsive();

  const { data: restaurantData } = useQuery({
    queryKey: ["restaurants-filter"],
    queryFn: () => GetRestaurantApi({ pageLess: true }),
    onError: (error) => handleErrorResponse(error),
  });

  const { data: categoryData } = useQuery({
    queryKey: ["subcategories-filter"],
    queryFn: () => GetCategoryApi({ parentId: "notnull", pageLess: true }),
    onError: (error) => handleErrorResponse(error),
  });

  const restaurants = restaurantData?.data?.data || [];
  const categories = categoryData?.data?.data || [];

  return (
    <div>
      <Flex justify="space-between" align="center" py="sm" wrap="wrap" gap={10}>
        <Flex gap={20} wrap="wrap">
          <div>
            <SearchInput
              handleRefresh={() => handleRefresh()}
              handleSearch={handleSearch}
              placeholder="Search Menu Item"
              invokeRefresh={invokingRefreshForSearchInput}
              refreshBtn={false}
            />
          </div>

          <Select
            placeholder="Filter by Restaurant"
            value={restaurantFilter}
            onChange={setRestaurantFilter}
            clearable
            data={restaurants.map((r) => ({ value: "" + r.id, label: r.name }))}
          />

          <Select
            placeholder="Filter by Category"
            value={categoryFilter}
            onChange={setCategoryFilter}
            clearable
            data={categories.map((c) => ({
              value: "" + c.id,
              label: `${c.parent?.name ?? ""} > ${c.name}`,
            }))}
          />

          <Flex gap={20} align="center" justify="center">
            <RefreshBtn handleRefresh={() => handleRefresh()} />
          </Flex>
        </Flex>

        <Flex justify="flex-end" align="center">
          <Group>
            <Button
              className="primary_btn"
              size={isLaptop ? "xs" : "sm"}
              onClick={() => openModal()}
              leftSection={<IconPlus />}
            >
              Add Menu Item
            </Button>
          </Group>
        </Flex>
      </Flex>
    </div>
  );
};

export default MenuItemFilters;