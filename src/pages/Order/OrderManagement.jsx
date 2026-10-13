import { Badge, Button, Flex, Select, Text } from "@mantine/core";
import { useMutation, useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import { GetOrderApi, UpdateOrderStatusApi } from "../../services/order";
import { NotificationUtil } from "../../utils/notifications";
import { handleErrorResponse } from "../../utils/utils";

import CustomPagination from "../../components/Global/CustomPagination";
import CustomTable from "../../components/Global/CustomTable";
import GlobalInitialPageLoader from "../../components/Global/GlobalInitialPageLoader";
import PageTop from "../../components/Global/PageTop";
import ServerErrorBox from "../../components/Global/ServerErrorBox";
import TablePaperContent from "../../components/Global/TablePaperContent";
import OrderFilters from "../../components/Order/OrderFilters";
import OrderDetailsModal from "@/components/Order/OrderDetailsModal";

const PAGE_SIZE = 20;
const PAGE_TITLE = "Order Management";

const STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending" },
  { value: "DELIVERED", label: "Delivered" },
  { value: "CANCELLED", label: "Cancelled" },
];

const STATUS_COLORS = {
  PENDING: "yellow",
  ACCEPTED: "blue",
  PREPARING: "indigo",
  OUT_FOR_DELIVERY: "grape",
  DELIVERED: "green",
  CANCELLED: "red",
};

const TERMINAL_STATUSES = ["DELIVERED", "CANCELLED"];

const TODAY = dayjs().format("YYYY-MM-DD");

const OrderManagement = () => {
  const [searchKey, setSearchKey] = useState(null);
  const [invokingRefreshForSearchInput, setInvokingRefreshForSearchInput] =
    useState(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  // default: আজকের order-ই দেখাবে
  const [dateRange, setDateRange] = useState([TODAY, TODAY]);

  useEffect(() => {
    document.title = "Order Management";
  }, []);

  const { data, isLoading, isFetching, refetch, error } = useQuery({
    queryKey: ["orders", searchKey, page, statusFilter, dateRange],
    queryFn: () =>
      GetOrderApi({
        page,
        pageSize: PAGE_SIZE,
        search: searchKey,
        status: statusFilter,
        dateFrom: dateRange[0] || undefined,
        dateTo: dateRange[1] || undefined,
      }),
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    retry: false,
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  const { mutate: statusMutate, isLoading: isChangingStatus } = useMutation({
    mutationFn: async ({ uuid, status }) =>
      await UpdateOrderStatusApi(uuid, { status }),
    onSuccess: (data) => {
      NotificationUtil({
        title: "Success",
        message: data.data.message,
        success: true,
      });
      refetch();
    },
    onError: (error) => handleErrorResponse(error),
  });

  const tableHeaders = [
    {
      key: "sl",
      headerTitle: "SL",
      row: (v, row, index) => total - ((page - 1) * PAGE_SIZE + index),
    },
    {
      key: "customer.name",
      headerTitle: "Customer",
      row: (keyData, rowData) => (
        <Flex direction="column" gap={0}>
          <Text size="sm">{rowData.customer?.name}</Text>
          <Text size="xs" c="dimmed">
            {rowData.customer?.phone}
          </Text>
        </Flex>
      ),
      style: { width: "15%" },
    },
    {
      key: "action",

      headerTitle: "Action",

      row: (_, row) => (
        <Button
          size="xs"
          variant="light"
          onClick={() => {
            setSelectedOrder(row);

            setDetailsOpen(true);
          }}
        >
          Details
        </Button>
      ),
    },

    {
      key: "total",
      headerTitle: "Total",
      row: (keyData) => `৳ ${keyData}`,
      style: { width: "10%" },
    },
    {
      key: "status",
      headerTitle: "Status",
      row: (keyData, rowData) => (
        <Select
          value={keyData}
          onChange={(value) =>
            value && statusMutate({ uuid: rowData.uuid, status: value })
          }
          disabled={TERMINAL_STATUSES.includes(keyData) || isChangingStatus}
          data={STATUS_OPTIONS}
          leftSection={
            <Badge color={STATUS_COLORS[keyData]} size="xs" circle />
          }
          size="xs"
          style={{ width: 180 }}
        />
      ),
      style: { width: "18%" },
    },
    {
      key: "createdAt",
      headerTitle: "Placed At",
      row: (keyData) => new Date(keyData).toLocaleString(),
      style: { width: "14%" },
    },
  ];

  const handleSearch = (value) => {
    setPage(1);
    setSearchKey(value.trim());
  };

  const handleRefresh = () => {
    setPage(1);
    setInvokingRefreshForSearchInput(!invokingRefreshForSearchInput);
    setSearchKey("");
    setStatusFilter(null);
    setDateRange([TODAY, TODAY]); // refresh করলে "Today" তে ফিরে আসবে
  };

  if (isLoading)
    return (
      <div>
        <GlobalInitialPageLoader filterNumber={1} btnNumber={1} />
      </div>
    );

  if (error)
    return (
      <div>
        <ServerErrorBox apiError={true} />
      </div>
    );

  const orders = data.data.data;
  const total = data.data.meta.total;

  return (
    <div>
      <PageTop PAGE_TITLE={PAGE_TITLE} underline />

      <TablePaperContent
        filters={
          <OrderFilters
            handleRefresh={handleRefresh}
            handleSearch={handleSearch}
            invokingRefreshForSearchInput={invokingRefreshForSearchInput}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            dateRange={dateRange}
            setDateRange={setDateRange}
          />
        }
        filterBadges={null}
        exportAndPagination={
          <Flex justify="flex-end">
            <CustomPagination
              page={page}
              setPage={setPage}
              total={total}
              pageSize={PAGE_SIZE}
            />
          </Flex>
        }
        table={
          <CustomTable
            tableHeaders={tableHeaders}
            noDataText="No Orders Found"
            isFetching={isFetching}
            data={orders}
          />
        }
      />
      <OrderDetailsModal
        opened={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        order={selectedOrder}
      />
    </div>
  );
};

export default OrderManagement;
