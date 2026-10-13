import React, { useEffect, useState } from "react";
import { Badge, Box, Flex, HoverCard, Text } from "@mantine/core";
import { IconUserCircle } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { GetDiyeJawLogs } from "../../services/log";
import {
  handleErrorResponse,
  normalizeUnderscoreText,
} from "../../utils/utils";
import CustomPagination from "../../components/Global/CustomPagination";
import CustomTable from "../../components/Global/CustomTable";
import GlobalInitialPageLoader from "../../components/Global/GlobalInitialPageLoader";
import PageTop from "../../components/Global/PageTop2";
import ServerErrorBox from "../../components/Global/ServerErrorBox";
import TablePaperContent from "../../components/Global/TablePaperContent";
import ActionLogFiltersDesktop from "../../components/ActionLogs/ActionLogFiltersDesktop";
import useResponsive from "../../constants/responsive";
import dayjs from "dayjs";

const PAGE_SIZE = 20;
const PAGE_TITLE = "Action Logs";

const ActionLogs = () => {
  const { isTablet } = useResponsive();

  const [page, setPage] = useState(1);
  const [searchKey, setSearchKey] = useState(null);
  const [invokingRefreshForSearchInput, setInvokingRefreshForSearchInput] =
    useState(null);
  const [action, setAction] = useState(null);
  const [referenceType, setReferenceType] = useState(null);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  useEffect(() => {
    document.title = "Action Logs | Diye Jao";
  }, []);

  const tableHeaders = [
    {
      key: "sl",
      headerTitle: "SL",
      row: (v, row, index) => (page - 1) * PAGE_SIZE + index + 1,
    },
    {
      key: "refereceType",
      headerTitle: "Ref. Type",
      row: (keyData) => normalizeUnderscoreText(keyData),
      style: { width: "15%" },
    },
    {
      key: "action",
      headerTitle: "Action",
      style: { width: "15%" },
    },
    {
      key: "description",
      headerTitle: "Description",
      row: (keyData) => (
        <Text fz="sm" style={{ maxWidth: "30em" }}>
          {keyData}
        </Text>
      ),
      style: { width: "30%" },
    },
    {
      key: "createdAt",
      headerTitle: "Create At",
      row: (keyData) => dayjs(keyData).format("DD MMM, YYYY, hh:mm A"),
      style: { width: "20%" },
    },
    {
      key: "issuer",
      headerTitle: "Issuer",
      row: (v, rowData) => (
        <HoverCard width={280} shadow="lg" position="bottom" openDelay={500}>
          <HoverCard.Target>
            <Flex gap={5} align="center">
              <IconUserCircle />
              <Text>{rowData?.userInfo?.name}</Text>
            </Flex>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            <Box p="sm">
              <Flex justify="space-between" align="center">
                <Text fw={600} fz="xs">
                  {rowData?.userInfo?.name}
                </Text>
                <Badge size="xs">{rowData?.userInfo?.roleInfo?.role}</Badge>
              </Flex>
              <Flex direction="column" gap={10} mt="sm">
                <Text fw={600} fz="xs">
                  Phone : {rowData?.userInfo?.phone}
                </Text>
                <Text fw={600} fz="xs">
                  Email : {rowData?.userInfo?.email}
                </Text>
              </Flex>
            </Box>
          </HoverCard.Dropdown>
        </HoverCard>
      ),
      style: { width: "20%" },
    },
  ];

  const { data, isLoading, isFetching, refetch, error } = useQuery({
    queryKey: [
      "ticket-logs",
      page,
      PAGE_SIZE,
      searchKey,
      referenceType,
      action,
    ],
    queryFn: () =>
      GetDiyeJawLogs({
        page,
        pageSize: PAGE_SIZE,
        searchKey,
        referenceType: referenceType,
        action: action,
      }),
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    retry: false,
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  const handleActionType = (value) => {
    setPage(1);
    setAction(value);
  };

  const handleReferenceType = (value) => {
    setReferenceType(value);
    setPage(1);
  };

  const handleSearch = (value) => {
    setPage(1);
    setSearchKey(value.trim());
  };

  const handleRefresh = () => {
    setPage(1);
    setInvokingRefreshForSearchInput(!invokingRefreshForSearchInput);
    setSearchKey("");
    setAction(null);
    setReferenceType(null);
  };

  if (isLoading)
    return (
      <div>
        <GlobalInitialPageLoader filterNumber={1} btnNumber={0} />
      </div>
    );

  if (error)
    return (
      <div>
        <ServerErrorBox apiError={true} />
      </div>
    );

  const { userLogs, total } = data.data.data;

  return (
    <div>
      <PageTop PAGE_TITLE={PAGE_TITLE} backBtn underline />

      <TablePaperContent
        filters={
          isTablet ? null : (
            <ActionLogFiltersDesktop
              handleRefresh={handleRefresh}
              handleSearch={handleSearch}
              invokingRefreshForSearchInput={invokingRefreshForSearchInput}
              searchPlaceholder="Search here..."
              action={action}
              refereceType={referenceType}
              handleActionType={handleActionType}
              handleReferenceType={handleReferenceType}
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
            />
          )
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
            noDataText="No Action Logs Found"
            isFetching={isFetching}
            data={userLogs}
          />
        }
      />
    </div>
  );
};

export default ActionLogs;
