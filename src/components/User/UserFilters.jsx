import { Button, Flex, Group, Select } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { GetRoleApi } from "../../services/role";
import useResponsive from "../../constants/responsive";
import { handleErrorResponse } from "../../utils/utils";
import RefreshBtn from "../Global/RefreshBtn";
import SearchInput from "../Global/SearchInput";

const UserFilters = ({
  handleRefresh,
  handleSearch,
  invokingRefreshForSearchInput,
  roleFilter,
  setRoleFilter,
  openModal,
}) => {
  const { isLaptop } = useResponsive();

  const { data: roleData } = useQuery({
    queryKey: ["roles-filter"],
    queryFn: () => GetRoleApi({ pageLess: true }),
    onError: (error) => handleErrorResponse(error),
  });

  const roles = roleData?.data?.data || [];

  return (
    <div>
      <Flex justify="space-between" align="center" py="sm" wrap="wrap" gap={10}>
        <Flex gap={20} wrap="wrap">
          <div>
            <SearchInput
              handleRefresh={() => handleRefresh()}
              handleSearch={handleSearch}
              placeholder="Search Name / Phone / Email"
              invokeRefresh={invokingRefreshForSearchInput}
              refreshBtn={false}
            />
          </div>

          <Select
            placeholder="Filter by Role"
            value={roleFilter}
            onChange={setRoleFilter}
            clearable
            data={roles.map((r) => ({ value: "" + r.id, label: r.role }))}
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
              Add User
            </Button>
          </Group>
        </Flex>
      </Flex>
    </div>
  );
};

export default UserFilters;
