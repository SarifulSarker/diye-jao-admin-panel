import { Button, Flex, Select } from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { IconCalendar } from "@tabler/icons-react";
import dayjs from "dayjs";
import React from "react";
import RefreshBtn from "../Global/RefreshBtn";
import SearchInput from "../Global/SearchInput";

const STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending" },
  { value: "ACCEPTED", label: "Accepted" },
  { value: "DELIVERED", label: "Delivered" },
  { value: "CANCELLED", label: "Cancelled" },
];

const TODAY = dayjs().format("YYYY-MM-DD");

const OrderFilters = ({
  handleRefresh,
  handleSearch,
  invokingRefreshForSearchInput,
  statusFilter,
  setStatusFilter,
  dateRange,
  setDateRange,
}) => {
  const isToday = dateRange[0] === TODAY && dateRange[1] === TODAY;
  const isAll = !dateRange[0] && !dateRange[1];

  return (
    <div>
      <Flex justify="space-between" align="center" py="sm" wrap="wrap" gap={10}>
        <Flex gap={15} align="center" wrap="wrap">
          <div>
            <SearchInput
              handleRefresh={() => handleRefresh()}
              handleSearch={handleSearch}
              placeholder="Search by Customer Number"
              invokeRefresh={invokingRefreshForSearchInput}
              refreshBtn={false}
            />
          </div>

          <Select
            placeholder="Filter by Status"
            value={statusFilter}
            onChange={setStatusFilter}
            clearable
            data={STATUS_OPTIONS}
          />

          <DatePickerInput
            type="range"
            placeholder="Select date range"
            leftSection={<IconCalendar size={16} />}
            value={[
              dateRange[0] ? new Date(dateRange[0]) : null,
              dateRange[1] ? new Date(dateRange[1]) : null,
            ]}
            onChange={(value) => {
              const [from, to] = value;
              setDateRange([
                from ? dayjs(from).format("YYYY-MM-DD") : null,
                to ? dayjs(to).format("YYYY-MM-DD") : null,
              ]);
            }}
            clearable
          />

          <Button
            variant={isToday ? "filled" : "light"}
            size="xs"
            onClick={() => setDateRange([TODAY, TODAY])}
          >
            Today
          </Button>

          <Button
            variant={isAll ? "filled" : "light"}
            size="xs"
            onClick={() => setDateRange([null, null])}
          >
            All Orders
          </Button>

          <Flex align="center" justify="center">
            <RefreshBtn handleRefresh={() => handleRefresh()} />
          </Flex>
        </Flex>
      </Flex>
    </div>
  );
};

export default OrderFilters;
