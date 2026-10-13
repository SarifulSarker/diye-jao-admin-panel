import React, { useEffect, useState } from "react";
import { ActionIcon, Button, Flex, Text, Tooltip } from "@mantine/core";
import { IconArrowLeft, IconRefresh } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { GetDiyeJawErrorLogs } from "../../services/log";
import { handleErrorResponse } from "../../utils/utils";
import CustomPagination from "../../components/Global/CustomPagination";
import CustomTable from "../../components/Global/CustomTable";
import GlobalInitialPageLoader from "../../components/Global/GlobalInitialPageLoader";
import PageTop from "../../components/Global/PageTop2";
import ServerErrorBox from "../../components/Global/ServerErrorBox";
import TablePaperContent from "../../components/Global/TablePaperContent";
import SearchInput from "../../components/Global/SearchInput";
import COLORS from "../../constants/Colors";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import useResponsive from "@/constants/responsive";

const PAGE_SIZE = 20;
const PAGE_TITLE = "Error Logs";

const ErrorLogs = () => {
  const [searchKey, setSearchKey] = useState(null);
  const [invokingRefreshForSearchInput, setInvokingRefreshForSearchInput] =
    useState(null);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const { isTablet, isMobile, isLaptop } = useResponsive();
  useEffect(() => {
    document.title = "Error Logs | Diye Jao";
  }, []);

  const tableHeaders = [
    {
      key: "sl",
      headerTitle: "SL",
      row: (v, row, index) => (page - 1) * PAGE_SIZE + index + 1,
    },
    {
      key: "errorMessage",
      headerTitle: "Error Message",
      style: { width: "25%" },
    },
    {
      key: "errorStack",
      headerTitle: "Error Stack",
      row: (keyData) => (
        <Text fz="sm" style={{ maxWidth: "40em" }}>
          {keyData}
        </Text>
      ),
      style: { width: "35%" },
    },
    {
      key: "context",
      headerTitle: "Context",
      style: { width: "20%" },
    },
    {
      key: "createdAt",
      headerTitle: "Created At",
      row: (keyData) => dayjs(keyData).format("DD MMM, YYYY, hh:mm A"),
      style: { width: "20%" },
    },
  ];

  const { data, isLoading, isFetching, refetch, error } = useQuery({
    queryKey: ["ticket-error-logs", searchKey, page],
    queryFn: () =>
      GetDiyeJawErrorLogs({
        page,
        pageSize: PAGE_SIZE,
        search: searchKey,
      }),
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    retry: false,
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  const handleSearch = (value) => {
    setPage(1);
    setSearchKey(value.trim());
  };

  const handleRefresh = () => {
    setPage(1);
    setInvokingRefreshForSearchInput(!invokingRefreshForSearchInput);
    setSearchKey("");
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

  const { errorLogs, total } = data.data.data;

  return (
    <div>
      <PageTop PAGE_TITLE={PAGE_TITLE} backBtn underline />

      <TablePaperContent
        filters={
          <Flex justify="flex-start" align="center" gap={10}>
            <SearchInput
              handleRefresh={handleRefresh}
              handleSearch={handleSearch}
              placeholder="Search here"
              invokeRefresh={invokingRefreshForSearchInput}
              refreshBtn={false}
              size="xs"
            />
            <Tooltip label="Refresh">
              <ActionIcon
                size="lg"
                onClick={handleRefresh}
                style={{ backgroundColor: COLORS.accent }}
                variant="filled"
              >
                <IconRefresh size={18} />
              </ActionIcon>
            </Tooltip>
          </Flex>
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
            noDataText="No Error Logs Found"
            isFetching={isFetching}
            data={errorLogs}
          />
        }
      />
    </div>
  );
};

export default ErrorLogs;
