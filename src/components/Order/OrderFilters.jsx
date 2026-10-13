import { Button, Flex, Select } from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { IconCalendar } from "@tabler/icons-react";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import RefreshBtn from "../Global/RefreshBtn";
import SearchInput from "../Global/SearchInput";

const STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending" },
  { value: "ACCEPTED", label: "Accepted" },
  { value: "DELIVERED", label: "Delivered" },
  { value: "CANCELLED", label: "Cancelled" },
];

const TODAY = dayjs().format("YYYY-MM-DD");

const toDateObj = (str) => (str ? new Date(str) : null);
const toDateStr = (date) => (date ? dayjs(date).format("YYYY-MM-DD") : null);

const OrderFilters = ({
  handleRefresh,
  handleSearch,
  invokingRefreshForSearchInput,
  statusFilter,
  setStatusFilter,
  dateRange,
  setDateRange,
}) => {
  // Submit না করা পর্যন্ত এই draft state-এই date রাখবে, parent-এ যাবে না
  const [draftStart, setDraftStart] = useState(toDateObj(dateRange[0]));
  const [draftEnd, setDraftEnd] = useState(toDateObj(dateRange[1]));

  // Today/All বাটন বা বাইরে থেকে dateRange change হলে draft-ও sync হবে
  useEffect(() => {
    setDraftStart(toDateObj(dateRange[0]));
    setDraftEnd(toDateObj(dateRange[1]));
  }, [dateRange]);

  const isToday = dateRange[0] === TODAY && dateRange[1] === TODAY;
  const isAll = !dateRange[0] && !dateRange[1];

  const handleStartChange = (date) => {
    setDraftStart(date);
    // start clear করলে end-ও clear হয়ে যাবে
    if (!date) setDraftEnd(null);
  };

  const handleSubmit = () => {
    setDateRange([toDateStr(draftStart), toDateStr(draftEnd)]);
  };

  const handleToday = () => {
    setDraftStart(new Date());
    setDraftEnd(new Date());
    setDateRange([TODAY, TODAY]);
  };

  const handleAll = () => {
    setDraftStart(null);
    setDraftEnd(null);
    setDateRange([null, null]);
  };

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
            placeholder="Start Date"
            leftSection={<IconCalendar size={16} />}
            value={draftStart}
            onChange={handleStartChange}
            clearable
            maxDate={draftEnd || undefined}
          />

          <DatePickerInput
            placeholder="End Date"
            leftSection={<IconCalendar size={16} />}
            value={draftEnd}
            onChange={setDraftEnd}
            clearable
            disabled={!draftStart}
            minDate={draftStart || undefined}
          />

          <Button size="xs" onClick={handleSubmit}>
            Submit
          </Button>

          <Button
            variant={isToday ? "filled" : "light"}
            size="xs"
            onClick={handleToday}
          >
            Today
          </Button>

          <Button
            variant={isAll ? "filled" : "light"}
            size="xs"
            onClick={handleAll}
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
