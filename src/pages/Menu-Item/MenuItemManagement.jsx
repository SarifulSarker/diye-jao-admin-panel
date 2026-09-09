import { ActionIcon, Avatar, Badge, Flex, Text, Tooltip } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { modals } from "@mantine/modals";
import React, { useEffect, useState } from "react";
import { DeleteMenuItemApi, GetMenuItemApi } from "../../services/menu-item";
import { NotificationUtil } from "../../utils/notifications";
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
import MenuItemFilters from "../../components/Menu-Item/MenuItemFilters";
import MenuItemForm from "../../components/Menu-Item/MenuItemForm";
import ImageView from "@/components/Global/ImageView";

const PAGE_SIZE = 20;
const PAGE_TITLE = "Menu Item Management";

const MenuItemManagement = () => {
  const [searchKey, setSearchKey] = useState(null);
  const [invokingRefreshForSearchInput, setInvokingRefreshForSearchInput] =
    useState(null);
  const [page, setPage] = useState(1);
  const [restaurantFilter, setRestaurantFilter] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState(null);

  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  const [detailsModal, detailsModalHandlers] = useDisclosure(false);

  useEffect(() => {
    document.title = "Menu Item Management";
  }, []);

  const tableHeaders = [
    {
      key: "sl",
      headerTitle: "SL",
      row: (v, row, index) => (page - 1) * PAGE_SIZE + index + 1,
    },
    {
      key: "imageUrl",
      headerTitle: "Photo",
      row: (keyData, rowData) => (
        <ImageView
          src={keyData}
          alt={rowData.name}
          fallback={rowData.name?.[0]}
        />
      ),
      style: { width: "8%" },
    },
    {
      key: "name",
      headerTitle: "Name",
      row: (keyData, rowData) => (
        <Flex align="center" gap={6}>
          <Text>{keyData}</Text>
          {rowData.isFeatured && (
            <Badge size="xs" color="orange" variant="light">
              Featured
            </Badge>
          )}
        </Flex>
      ),
      style: { width: "18%" },
    },
    {
      key: "totalOrderedCount",
      headerTitle: "Total Order",
      style: { width: "12%" },
    },
    {
      key: "restaurant.name",
      headerTitle: "Restaurant",
      style: { width: "15%" },
    },
    {
      key: "category.name",
      headerTitle: "Category",
      style: { width: "12%" },
    },
    {
      key: "price",
      headerTitle: "Price",
      row: (keyData, rowData) => (
        <Flex direction="column" gap={0}>
          {rowData.discountType ? (
            <>
              <Text size="xs" c="dimmed" td="line-through">
                ৳ {keyData}
              </Text>
              <Text fw={600}>৳ {rowData.finalPrice}</Text>
            </>
          ) : (
            <Text>৳ {keyData}</Text>
          )}
        </Flex>
      ),
      style: { width: "12%" },
    },
    {
      key: "isAvailable",
      headerTitle: "Status",
      row: (keyData) => (
        <Badge color={keyData ? "green" : "gray"}>
          {keyData ? "Available" : "Unavailable"}
        </Badge>
      ),
      style: { width: "10%" },
    },
    {
      key: "action",
      headerTitle: "Action",
      row: (keyData, rowData) => (
        <Flex gap={10}>
          <Tooltip label="Edit Menu Item">
            <ActionIcon
              variant="light"
              color="teal"
              onClick={() => {
                setSelectedMenuItem(rowData);
                detailsModalHandlers.open();
              }}
            >
              <IconEdit size={16} />
            </ActionIcon>
          </Tooltip>
          <Tooltip label="Delete Menu Item">
            <ActionIcon
              variant="light"
              color="red"
              onClick={() => openDeleteModal(rowData)}
            >
              <IconTrash size={16} />
            </ActionIcon>
          </Tooltip>
        </Flex>
      ),
    },
  ];

  const { data, isLoading, isFetching, refetch, error } = useQuery({
    queryKey: ["menu-items", searchKey, page, restaurantFilter, categoryFilter],
    queryFn: () =>
      GetMenuItemApi({
        page,
        pageSize: PAGE_SIZE,
        search: searchKey,
        restaurantId: restaurantFilter,
        categoryId: categoryFilter,
      }),
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    retry: false,
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  const { mutate: deleteMutate } = useMutation({
    mutationFn: async (uuid) => await DeleteMenuItemApi(uuid),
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

  const openDeleteModal = (menuItem) => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to delete "{menuItem.name}"? This cannot be
          undone.
        </Text>
      ),
      labels: { confirm: "Delete", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onConfirm: () => deleteMutate(menuItem.uuid),
    });
  };

  const handleSearch = (value) => {
    setPage(1);
    setSearchKey(value.trim());
  };

  const handleRefresh = () => {
    setPage(1);
    setInvokingRefreshForSearchInput(!invokingRefreshForSearchInput);
    setSearchKey("");
    setRestaurantFilter(null);
    setCategoryFilter(null);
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

  const menuItems = data.data.data;
  const total = data.data.meta.total;

  return (
    <div>
      <PageTop PAGE_TITLE={PAGE_TITLE} underline />

      <CustomDrawer
        open={detailsModal}
        setOpen={detailsModalHandlers.close}
        setSelected={setSelectedMenuItem}
        refetch={refetch}
        drawerContent={
          <MenuItemForm
            update={isObjectAndHasProperties(selectedMenuItem)}
            defaultValues={selectedMenuItem}
            onUpdate={({ close }) => {
              refetch();
              setSelectedMenuItem(null);
              if (close) {
                detailsModalHandlers.close();
              }
            }}
          />
        }
        drawerTitle={
          isObjectAndHasProperties(selectedMenuItem)
            ? "Edit Menu Item"
            : "Add Menu Item"
        }
      />

      <TablePaperContent
        filters={
          <MenuItemFilters
            handleRefresh={handleRefresh}
            handleSearch={handleSearch}
            invokingRefreshForSearchInput={invokingRefreshForSearchInput}
            restaurantFilter={restaurantFilter}
            setRestaurantFilter={setRestaurantFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            openModal={() => {
              setSelectedMenuItem(null);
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
            noDataText="No Menu Items Found"
            isFetching={isFetching}
            data={menuItems}
          />
        }
      />
    </div>
  );
};

export default MenuItemManagement;
