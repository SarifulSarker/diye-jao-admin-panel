import { ActionIcon, Flex, Text, Tooltip } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import { modals } from "@mantine/modals";
import { DeleteCategoryApi, GetCategoryApi } from "../../services/category";
import { NotificationUtil } from "../../utils/notifications";
import {
  handleErrorResponse,
  isObjectAndHasProperties,
} from "../../utils/utils";
import CustomDrawer from "../../components/Global/CustomDrawer";
import CustomPagination from "../../components/Global/CustomPagination";
import CustomTable from "../../components/Global/CustomTable";
import GlobalInitialPageLoader from "../../components/Global/GlobalInitialPageLoader";
import ServerErrorBox from "../../components/Global/ServerErrorBox";
import TablePaperContent from "../../components/Global/TablePaperContent";
import CategoryFilters from "./CategoryFilters";
import CategoryForm from "./CategoryForm";

const PAGE_SIZE = 20;

const Category = ({ activeTab }) => {
  const [searchKey, setSearchKey] = useState(null);
  const [invokingRefreshForSearchInput, setInvokingRefreshForSearchInput] =
    useState(null);
  const [page, setPage] = useState(1);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [detailsModal, detailsModalHandlers] = useDisclosure(false);

  const queryClient = useQueryClient();

  const tableHeaders = [
    {
      key: "name",
      headerTitle: "Name",
      style: { width: "30%" },
    },
    {
      key: "createdAt",
      headerTitle: "Created At",
      row: (keyData) => new Date(keyData).toLocaleDateString(),
      style: { width: "20%" },
    },
    {
      key: "action",
      headerTitle: "Action",
      row: (keyData, rowData) => (
        <Flex gap={10}>
          <Tooltip label="Edit Category">
            <ActionIcon
              variant="light"
              color="teal"
              onClick={() => {
                setSelectedCategory(rowData);
                detailsModalHandlers.open();
              }}
            >
              <IconEdit size={16} />
            </ActionIcon>
          </Tooltip>
          <Tooltip label="Delete Category">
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
    queryKey: ["categories", searchKey, page],
    queryFn: () =>
      GetCategoryApi({
        page,
        pageSize: PAGE_SIZE,
        search: searchKey,
        parentId: "null", // শুধু root-level category
      }),
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    enabled: activeTab === "category",
    retry: false,
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  const { mutate: deleteMutate } = useMutation({
    mutationFn: async (uuid) => await DeleteCategoryApi(uuid),
    onSuccess: (data) => {
      NotificationUtil({ title: "Success", message: data.data.message, success: true });
      refetch();
    },
    onError: (error) => handleErrorResponse(error),
  });

  const openDeleteModal = (category) => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to delete "{category.name}"? This cannot be undone.
        </Text>
      ),
      labels: { confirm: "Delete", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onConfirm: () => deleteMutate(category.uuid),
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

  const categories = data.data.data;
  const total = data.data.meta.total;

  return (
    <div>
      <CustomDrawer
        open={detailsModal}
        setOpen={detailsModalHandlers.close}
        setSelected={setSelectedCategory}
        refetch={refetch}
        drawerContent={
          <CategoryForm
            update={isObjectAndHasProperties(selectedCategory)}
            defaultValues={selectedCategory}
            onUpdate={({ close }) => {
              refetch();
              setSelectedCategory(null);
              if (close) {
                detailsModalHandlers.close();
              }
            }}
          />
        }
        drawerTitle={
          isObjectAndHasProperties(selectedCategory) ? "Edit Category" : "Add Category"
        }
      />

      <TablePaperContent
        filters={
          <CategoryFilters
            handleRefresh={handleRefresh}
            handleSearch={handleSearch}
            invokingRefreshForSearchInput={invokingRefreshForSearchInput}
            openModal={() => {
              setSelectedCategory(null);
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
            noDataText="No Categories Found"
            isFetching={isFetching}
            data={categories}
          />
        }
      />
    </div>
  );
};

export default Category;