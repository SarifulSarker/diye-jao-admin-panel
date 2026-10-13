import React from "react";
import SearchInput from "../Global/SearchInput";
import { ActionIcon, Flex, Select, Tooltip } from "@mantine/core";
import COLORS from "../../constants/Colors";
import { IconRefresh } from "@tabler/icons-react";
import { actionTypes, logRefTypes } from "../../constants/Const";

const ActionLogFiltersDesktop = ({
  handleRefresh,
  handleSearch,
  invokingRefreshForSearchInput,
  searchPlaceholder,
  handleActionType,
  action,
  refereceType,
  handleReferenceType,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
}) => {
  return (
    <div>
      <Flex justify="space-between" align="center" py="sm">
        <Flex gap={5} align="center">
          <SearchInput
            handleRefresh={() => handleRefresh()}
            handleSearch={handleSearch}
            placeholder={searchPlaceholder ? searchPlaceholder : "Search Users"}
            invokeRefresh={invokingRefreshForSearchInput}
            refreshBtn={false}
            size="xs"
          />
          <div>
            <Select
              placeholder="Select Ref."
              data={
                logRefTypes?.map((type) => ({
                  value: type.value,
                  label: type.label,
                })) || []
              }
              onChange={handleReferenceType}
              value={refereceType}
            />
          </div>
          <div>
            <Select
              placeholder="Select Action"
              data={
                actionTypes?.map((type) => ({
                  value: type.value,
                  label: type.label,
                })) || []
              }
              onChange={handleActionType}
              value={action}
            />
          </div>
          <Flex gap={20} align="center" justify="center">
            <Tooltip label="Refresh">
              <ActionIcon
                size="lg"
                onClick={() => {
                  handleRefresh();
                }}
                style={{
                  backgroundColor: COLORS.accent,
                }}
                variant="filled"
              >
                <IconRefresh size={18} />
              </ActionIcon>
            </Tooltip>
          </Flex>
        </Flex>
      </Flex>
    </div>
  );
};

export default ActionLogFiltersDesktop;
