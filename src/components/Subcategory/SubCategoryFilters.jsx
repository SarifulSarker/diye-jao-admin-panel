import { Button, Flex, Group, Select } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { GetCategoryApi } from "../../services/category.js";

import { handleErrorResponse } from "../../utils/utils";
import useResponsive from "../../constants/responsive.js";
import RefreshBtn from "../../components/Global/RefreshBtn.jsx";
import SearchInput from "../../components/Global/SearchInput.jsx";

const SubCategoryFilters = ({
  handleRefresh,
  handleSearch,
  invokingRefreshForSearchInput,
  parentCategory,
  setParentCategory,
  openModal,
}) => {
  const { isLaptop } = useResponsive();

  const { data } = useQuery({
    queryKey: ["root-categories-filter"],
    queryFn: () => GetCategoryApi({ parentId: "null", pageLess: true }),
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    retry: false,
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  const rootCategories = data?.data?.data || [];

  return (
    <div>
      <Flex justify="space-between" align="center" py="sm">
        <Flex gap={20}>
          <div>
            <SearchInput
              handleRefresh={() => handleRefresh()}
              handleSearch={handleSearch}
              placeholder="Search Subcategory"
              invokeRefresh={invokingRefreshForSearchInput}
              refreshBtn={false}
            />
          </div>

          <Select
            placeholder="Filter by Category"
            value={parentCategory}
            onChange={setParentCategory}
            clearable
            data={rootCategories.map((cat) => ({
              value: "" + cat.id,
              label: cat.name,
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
              Add Subcategory
            </Button>
          </Group>
        </Flex>
      </Flex>
    </div>
  );
};

export default SubCategoryFilters;