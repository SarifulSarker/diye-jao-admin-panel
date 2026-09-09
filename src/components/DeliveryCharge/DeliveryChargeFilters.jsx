import { Button, Flex, Group } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import React from "react";
import useResponsive from "../../constants/responsive";
import RefreshBtn from "../Global/RefreshBtn";
import SearchInput from "../Global/SearchInput";

const DeliveryChargeFilters = ({
  handleRefresh,
  handleSearch,
  invokingRefreshForSearchInput,
  openModal,
}) => {
  const { isLaptop } = useResponsive();

  return (
    <div>
      <Flex justify="space-between" align="center" py="sm">
        <Flex gap={20}>
          <div>
            <SearchInput
              handleRefresh={() => handleRefresh()}
              handleSearch={handleSearch}
              placeholder="Search Area"
              invokeRefresh={invokingRefreshForSearchInput}
              refreshBtn={false}
            />
          </div>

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
              Add Delivery Charge
            </Button>
          </Group>
        </Flex>
      </Flex>
    </div>
  );
};

export default DeliveryChargeFilters;
