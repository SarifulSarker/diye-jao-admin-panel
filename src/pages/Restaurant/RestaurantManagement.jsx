import { ActionIcon, Badge, Flex, Tooltip } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEdit } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { GetRestaurantApi } from "../../services/restaurant";
import {
  handleErrorResponse,
  isObjectAndHasProperties,
} from "../../utils/utils";
import CustomDrawer from "../../components/Global/CustomDrawer";
import CustomPagination from "../../components/Global/CustomPagination";
import CustomTable from "../../components/Global/CustomTable";
import GlobalInitialPageLoader from "../../components/Global/GlobalInitialPageLoader";
import PageTop from "../../components/Global/PageTop";
import ServerErrorBox from "../../components/Global/ServerErrorBox";
import TablePaperContent from "../../components/Global/TablePaperContent";
import RestaurantFilters from "../../components/Restaurant/RestaurantFilters";
import RestaurantForm from "../../components/Restaurant/RestaurantForm";

const PAGE_SIZE = 20;
const PAGE_TITLE = "Restaurant Management";

const RestaurantManagement = () => {
  const [searchKey, setSearchKey] = useState(null);
  const [invokingRefreshForSearchInput, setInvokingRefreshForSearchInput] =
    useState(null);
  const [page, setPage] = useState(1);

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [detailsModal, detailsModalHandlers] = useDisclosure(false);

  useEffect(() => {
    document.title = "Restaurant Management | Food চাই";
  }, []);

  const tableHeaders = [
    {
      key: "name",
      headerTitle: "Name",
      style: { width: "20%" },
    },
    {
      key: "address",
      headerTitle: "Address",
      style: { width: "25%" },
    },
    {
      key: "isOpen",
      headerTitle: "Open Status",
      row: (keyData) => (
        <Badge color={keyData ? "green" : "gray"}>
          {keyData ? "Open" : "Closed"}
        </Badge>
      ),
      style: { width: "12%" },
    },
    {
      key: "isActive",
      headerTitle: "Status",
      row: (keyData) => (
        <Badge color={keyData ? "green" : "red"}>
          {keyData ? "Active" : "Inactive"}
        </Badge>
      ),
      style: { width: "12%" },
    },
    {
      key: "action",
      headerTitle: "Action",
      row: (keyData, rowData) => (
        <Flex gap={10}>
          <Tooltip label="Edit Restaurant">
            <ActionIcon
              variant="light"
              color="teal"
              onClick={() => {
                setSelectedRestaurant(rowData);
                detailsModalHandlers.open();
              }}
            >
              <IconEdit size={16} />
            </ActionIcon>
          </Tooltip>
        </Flex>
      ),
    },
  ];

  const { data, isLoading, isFetching, refetch, error } = useQuery({
    queryKey: ["restaurants", searchKey, page],
    queryFn: () =>
      GetRestaurantApi({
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
        <GlobalInitialPageLoader filterNumber={1} btnNumber={1} />
      </div>
    );

  if (error)
    return (
      <div>
        <ServerErrorBox apiError={true} />
      </div>
    );

  const restaurants = data.data.data;
  const total = data.data.meta.total;

  return (
    <div>
      <PageTop PAGE_TITLE={PAGE_TITLE} underline />

      <CustomDrawer
        open={detailsModal}
        setOpen={detailsModalHandlers.close}
        setSelected={setSelectedRestaurant}
        refetch={refetch}
        drawerContent={
          <RestaurantForm
            update={isObjectAndHasProperties(selectedRestaurant)}
            defaultValues={selectedRestaurant}
            onUpdate={({ close }) => {
              refetch();
              setSelectedRestaurant(null);
              if (close) {
                detailsModalHandlers.close();
              }
            }}
          />
        }
        drawerTitle={
          isObjectAndHasProperties(selectedRestaurant)
            ? "Edit Restaurant"
            : "Add Restaurant"
        }
      />

      <TablePaperContent
        filters={
          <RestaurantFilters
            handleRefresh={handleRefresh}
            handleSearch={handleSearch}
            invokingRefreshForSearchInput={invokingRefreshForSearchInput}
            openModal={() => {
              setSelectedRestaurant(null);
              detailsModalHandlers.open();
            }}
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
            noDataText="No Restaurants Found"
            isFetching={isFetching}
            data={restaurants}
          />
        }
      />
    </div>
  );
};

export default RestaurantManagement;
